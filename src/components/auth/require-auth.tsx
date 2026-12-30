import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { LoginPage } from "@/components/auth/login-page";

// Client-side gate: private content renders only with an active session.
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading, configured } = useAuth();

  useEffect(() => {
    if (!loading && !session && configured) window.location.hash = "";
  }, [loading, session, configured]);

  if (!configured) {
    return (
      <div className="auth-screen">
        <div className="auth-card">
          <h1>Conexão pendente</h1>
          <p className="auth-subtitle">
            O Meu Capital ainda não está conectado ao banco de dados seguro. Preencha as chaves do
            Supabase no arquivo <strong>.env</strong> e reinicie o aplicativo.
          </p>
        </div>
      </div>
    );
  }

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
