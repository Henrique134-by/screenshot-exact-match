import { useState, type FormEvent } from "react";
import { ChartNoAxesCombined, Loader2, LogIn, UserPlus } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginPage() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (mode === "signup" && password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    setSubmitting(true);
    const result =
      mode === "signin" ? await signIn(email, password) : await signUp(email, password, name);
    setSubmitting(false);
    if (result.error) setError(result.error);
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-icon">
            <ChartNoAxesCombined size={26} />
          </span>
          <span>
            meu<span className="text-primary">capital</span>
            <span className="brand-caption">SEU DINHEIRO. SUA LIBERDADE.</span>
          </span>
        </div>

        <h1>{mode === "signin" ? "Bem-vindo de volta" : "Criar sua conta"}</h1>
        <p className="auth-subtitle">
          {mode === "signin"
            ? "Entre para acessar seu espaço financeiro privado."
            : "Crie sua conta para começar a registrar suas metas reais."}
        </p>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {mode === "signup" && (
            <div className="form-field">
              <Label htmlFor="auth-name">Nome</Label>
              <Input
                id="auth-name"
                type="text"
                autoComplete="name"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={80}
              />
            </div>
          )}
          <div className="form-field">
            <Label htmlFor="auth-email">E-mail</Label>
            <Input
              id="auth-email"
              type="email"
              autoComplete="email"
              placeholder="voce@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <Label htmlFor="auth-password">Senha</Label>
            <Input
              id="auth-password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              placeholder="Mínimo de 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          {mode === "signup" && (
            <div className="form-field">
              <Label htmlFor="auth-confirm">Confirmar senha</Label>
              <Input
                id="auth-confirm"
                type="password"
                autoComplete="new-password"
                placeholder="Repita a senha"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
          )}

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Aguarde...
              </>
            ) : mode === "signin" ? (
              <>
                <LogIn size={17} /> Entrar
              </>
            ) : (
              <>
                <UserPlus size={17} /> Criar conta
              </>
            )}
          </Button>
        </form>

        <button
          type="button"
          className="auth-toggle"
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setError(null);
          }}
        >
          {mode === "signin"
            ? "Ainda não tem conta? Criar agora"
            : "Já tem conta? Fazer login"}
        </button>
      </div>
    </div>
  );
}
