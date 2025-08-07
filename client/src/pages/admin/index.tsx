import { useEffect } from "react";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { AdminLogin } from "./admin-login";
import { AdminDashboard } from "./admin-dashboard";
import { Loader2 } from "lucide-react";

export function AdminPanel() {
  const { isAuthenticated, isLoading } = useAdminAuth();

  useEffect(() => {
    document.title = "Admin Panel - Netro İnşaat";
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-netro-primary" />
          <p className="text-muted-foreground">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={() => window.location.reload()} />;
  }

  return <AdminDashboard />;
}