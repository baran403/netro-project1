import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import type { Request, Response, NextFunction } from 'express';
import { db } from './db';
import { adminUsers, adminSessions } from '@shared/schema';
import { eq, and, gt } from 'drizzle-orm';

// Admin session interface
interface AdminSession {
  adminId: string;
  username: string;
  expiresAt: Date;
}

// Session store
const sessionStore = new Map<string, AdminSession>();

// Create admin user (run once)
export async function createAdminUser(username: string, password: string) {
  const hashedPassword = await bcrypt.hash(password, 10);
  
  try {
    const [admin] = await db.insert(adminUsers).values({
      username,
      passwordHash: hashedPassword,
    }).returning();
    
    console.log('Admin user created:', admin.username);
    return admin;
  } catch (error) {
    console.log('Admin user might already exist');
    return null;
  }
}

// Authenticate admin
export async function authenticateAdmin(username: string, password: string): Promise<string | null> {
  const [admin] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.username, username));
    
  if (!admin) {
    return null;
  }
  
  const isValid = await bcrypt.compare(password, admin.passwordHash);
  if (!isValid) {
    return null;
  }
  
  // Create session token
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
  
  // Store session in database
  await db.insert(adminSessions).values({
    adminId: admin.id,
    token,
    expiresAt,
  });
  
  // Also store in memory for quick access
  sessionStore.set(token, {
    adminId: admin.id,
    username: admin.username,
    expiresAt,
  });
  
  return token;
}

// Verify session token
export async function verifySession(token: string): Promise<AdminSession | null> {
  // Check memory store first
  const session = sessionStore.get(token);
  if (session && session.expiresAt > new Date()) {
    return session;
  }
  
  // Check database
  const [dbSession] = await db
    .select({
      adminId: adminSessions.adminId,
      username: adminUsers.username,
      expiresAt: adminSessions.expiresAt,
    })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminSessions.adminId, adminUsers.id))
    .where(
      and(
        eq(adminSessions.token, token),
        gt(adminSessions.expiresAt, new Date())
      )
    );
    
  if (!dbSession) {
    return null;
  }
  
  // Update memory store
  const sessionData = {
    adminId: dbSession.adminId,
    username: dbSession.username,
    expiresAt: dbSession.expiresAt,
  };
  sessionStore.set(token, sessionData);
  
  return sessionData;
}

// Logout admin
export async function logoutAdmin(token: string): Promise<void> {
  // Remove from memory store
  sessionStore.delete(token);
  
  // Remove from database
  await db.delete(adminSessions).where(eq(adminSessions.token, token));
}

// Middleware to protect admin routes
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  const session = await verifySession(token);
  if (!session) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
  
  // Add session to request
  (req as any).adminSession = session;
  next();
}

// Initialize admin user if none exists
export async function initializeAdminUser() {
  try {
    const [existingAdmin] = await db.select().from(adminUsers).limit(1);
    
    if (!existingAdmin) {
      // Create default admin user
      await createAdminUser('admin', 'netro123!');
      console.log('Default admin user created: admin / netro123!');
    }
  } catch (error) {
    console.error('Error initializing admin user:', error);
  }
}