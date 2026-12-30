import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { LoginPage } from "@/components/auth/login-page";

// Client-side gate: private content renders only with an active session.
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();

  useEffect(() => {
    if (!loading && !session) window.location.hash = "";
  }, [loading, session]);

  if (loading) {
    return (
      <div className="auth-loading">
        <div className="spinner" aria-label="Carregando" />
      </div>
    );
  }

  if (!session) return <LoginPage />;
  return <>{children}</>;
}
