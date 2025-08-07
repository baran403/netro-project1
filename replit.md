# Overview

Netro Construction Group is a full-stack web application built for a Turkish construction company. The application showcases the company's projects, services, corporate information, and news updates through a modern, professional interface. It features a comprehensive content management system (CMS) with a secure admin panel that allows non-technical users to edit all website content across every page.

## Comprehensive CMS Features

The application now includes a production-ready CMS with:
- **Secure Admin Access**: Password-protected admin panel at `/admin/cms` (admin / netro123!)
- **Complete Content Management**: Full CRUD operations for pages, projects, news, services, and references
- **Multi-language Support**: Turkish/English content management with fallback system
- **Content Versioning**: Revision history and rollback capabilities for all content
- **Scheduled Publishing**: Plan content publication with automatic publishing system
- **Media Management**: Advanced media library with WebP conversion and thumbnail generation
- **Role-based Access**: Admin, Editor, Media Manager, and Viewer roles with granular permissions
- **SEO Management**: Meta tags, Open Graph, and sitemap generation
- **Activity Logging**: Complete audit trail of all content changes

The application maintains the original corporate website structure while adding comprehensive backend management capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming and responsive design
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility and consistency
- **State Management**: TanStack React Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture  
- **Runtime**: Node.js with Express.js framework for REST API endpoints
- **Language**: TypeScript for end-to-end type safety
- **Data Layer**: Enhanced in-memory storage with comprehensive CMS interface abstraction
- **API Design**: RESTful endpoints for all content types with advanced filtering and search
- **CMS API**: Complete CRUD operations with versioning, scheduling, and media management
- **Authentication**: Secure admin authentication with role-based access control
- **Content Versioning**: Automatic revision tracking with rollback capabilities
- **Scheduled Publishing**: Cron-based automatic content publishing system
- **Development**: Hot module replacement and development middleware integration

## Database & Storage
- **Current**: Enhanced in-memory storage with comprehensive CMS data models
- **Schema**: Complete CMS schema with Drizzle ORM and PostgreSQL dialect
- **Structure**: Advanced tables for pages, projects, news, services, references, media library, user management, content revisions, and activity logging
- **CMS Tables**: 
  - `pages` - Dynamic page management with sections and SEO
  - `projects_enhanced` - Extended project data with galleries and metadata
  - `news_enhanced` - Advanced news system with scheduling
  - `services` - Service/activity area management
  - `references_enhanced` - Client testimonials and references
  - `media_library` - Complete media management with WebP support
  - `admin_users` - Role-based user management
  - `content_revisions` - Version control for all content
  - `activity_log` - Complete audit trail
  - `site_settings` - Global site configuration
- **Migration**: Drizzle-kit configured for full CMS schema deployment

## Styling & Design System
- **Color Palette**: Custom Netro brand colors (primary green, secondary blue, accent orange)
- **Typography**: Poppins font for headings, Inter for body text
- **Components**: Comprehensive UI component system with consistent styling
- **Responsive**: Mobile-first approach with breakpoint-based layouts
- **Theme**: CSS custom properties for maintainable color and spacing systems

# CMS Architecture Implementation

Based on comprehensive Turkish specifications document, the CMS includes:

## Content Types
- **Pages**: Dynamic page builder with section-based content management
- **Projects**: Enhanced project portfolio with categories, galleries, and project status
- **News**: Advanced news system with scheduling and categorization  
- **Services**: Activity areas and service offerings management
- **References**: Client testimonials and company references
- **Media Library**: Advanced media management with automatic processing

## Key Features
- **Turkish Character Support**: Proper slug generation with Turkish character normalization
- **SEO Optimization**: Complete meta tag management with automatic sitemap/RSS generation
- **Content Scheduling**: Advanced scheduling system with automatic publication
- **Multi-language**: TR (required) and EN (optional) with fallback system
- **Versioning**: Complete revision history with diff view and rollback
- **Role Management**: Granular permissions for Admin, Editor, Media Manager, Viewer
- **Activity Logging**: Complete audit trail with user actions and timestamps

## API Architecture
- **Authentication**: JWT-based admin authentication with session management
- **CRUD Operations**: Complete REST API for all content types with advanced filtering
- **Media Processing**: Automatic WebP conversion with thumbnail generation
- **Content Validation**: Zod-based validation with comprehensive error handling
- **Scheduled Tasks**: Cron-based system for automatic content publication

# External Dependencies

## Core Framework Dependencies
- **React & TypeScript**: Frontend framework with type safety
- **Express.js**: Backend server framework  
- **Vite**: Build tool and development server
- **Wouter**: Lightweight client-side routing

## UI & Styling Libraries
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for component variant management

## Data Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Runtime type validation and schema definition
- **Drizzle ORM**: Type-safe database ORM (configured for PostgreSQL)

## Development Tools
- **Replit Integration**: Development environment plugins and error handling
- **PostCSS & Autoprefixer**: CSS processing and browser compatibility
- **TypeScript**: Static type checking across frontend and backend

## Production Database (Configured)
- **Neon Database**: Serverless PostgreSQL database (connection ready)
- **Drizzle Kit**: Database migrations and schema management
- **Connection Pooling**: Built-in connection management for production scaling