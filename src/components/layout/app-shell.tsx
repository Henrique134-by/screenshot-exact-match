import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  LayoutDashboard,
  ArrowLeftRight,
  BriefcaseBusiness,
  Bike,
  CreditCard,
  Target,
  ChartNoAxesCombined,
  Settings2,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  ChevronRight,
  FlaskConical,
  ShieldCheck,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth";

const navigation = [
  { title: "Dashboard", to: "/", icon: LayoutDashboard },
  { title: "Financeiro", to: "/financeiro", icon: ArrowLeftRight },
  { title: "Trabalho", to: "/trabalho", icon: BriefcaseBusiness },
  { title: "Veículos", to: "/veiculos", icon: Bike },
  { title: "Contas e cartões", to: "/contas-cartoes", icon: CreditCard },
  { title: "Metas", to: "/metas", icon: Target },
  { title: "Relatórios", to: "/relatorios", icon: ChartNoAxesCombined },
  { title: "Configurações", to: "/configuracoes", icon: Settings2 },
] as const;

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label="Meu Capital — início">
      <span className="brand-icon">
        <ChartNoAxesCombined size={23} />
      </span>
      {!compact && (
        <span>
          meu<span className="text-primary">capital</span>
          <span className="brand-caption">SEU DINHEIRO. SUA LIBERDADE.</span>
        </span>
      )}
    </Link>
  );
}
function Navigation({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav aria-label="Navegação principal" className="nav-list">
      {navigation.map(({ title, to, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          onClick={onNavigate}
          title={compact ? title : undefined}
          aria-label={title}
          aria-current={pathname === to ? "page" : undefined}
          className={`nav-item ${pathname === to ? "active" : ""}`}
        >
          <Icon size={19} />
          {!compact && <span>{title}</span>}
          {!compact && pathname === to && <span className="nav-dot" />}
        </Link>
      ))}
    </nav>
  );
}
export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const { user } = useAuth();
  const displayName =
    (user?.user_metadata?.name as string | undefined) || user?.email?.split("@")[0] || "Sessão ativa";
  const initials =
    displayName
      .split(/\s+/)
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "MC";
  const email = user?.email ?? "Conectado";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = navigation.find((item) => item.to === pathname)?.title ?? "Meu Capital";
  return (
    <div className={`app-shell ${collapsed ? "is-collapsed" : ""}`}>
      <aside className="desktop-sidebar">
        <Brand compact={collapsed} />
        <div className="sidebar-section">{!collapsed && "PRINCIPAL"}</div>
        <Navigation compact={collapsed} />
        <div className="sidebar-bottom">
          {!collapsed && (
            <div className="sidebar-note">
              <span className="note-icon">
                <ShieldCheck size={20} />
              </span>
              <strong>Seu futuro, no controle.</strong>
              <p>Cada decisão de hoje constrói o seu amanhã.</p>
              <Link to="/metas">
                Explore suas metas <ArrowUpRight size={14} />
              </Link>
            </div>
          )}
          <div className="owner">
            <span className="avatar">{initials}</span>
            {!collapsed && (
              <div>
                <strong>{displayName}</strong>
                <span>{email}</span>
              </div>
            )}
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <div className="flex items-center gap-4">
            <button
              className="icon-button desktop-toggle"
              aria-label={collapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
            </button>
            <div className="mobile-toggle">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <button className="icon-button" aria-label="Abrir menu">
                    <Menu size={21} />
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="mobile-sheet">
                  <SheetTitle className="sr-only">Menu do Meu Capital</SheetTitle>
                  <SheetDescription className="sr-only">
                    Navegue pelas áreas do aplicativo.
                  </SheetDescription>
                  <Brand />
                  <Navigation onNavigate={() => setOpen(false)} />
                </SheetContent>
              </Sheet>
            </div>
            <div className="breadcrumb">
              <span>Meu Capital</span>
              <ChevronRight size={13} />
              <strong>{current}</strong>
            </div>
          </div>
          <div className="topbar-right">
            <span className="demo-pill">
              <FlaskConical size={13} /> Modo demonstrativo
            </span>
            <span className="avatar small" title="Pedro Santos">
              PS
            </span>
          </div>
        </header>
        <main
          id="conteudo"
          className="main-content"
          data-testid={hydrated ? "app-ready" : undefined}
        >
          {children}
        </main>
        <footer className="app-footer">
          <span>
            Meu Capital <span className="footer-dot">·</span> Clareza para suas finanças.
          </span>
          <span>Interface demonstrativa · Nenhum dado real</span>
        </footer>
      </div>
      <nav className="mobile-bottom" aria-label="Navegação rápida">
        {navigation
          .filter((item) => ["/", "/financeiro", "/trabalho", "/metas"].includes(item.to))
          .map(({ title, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              aria-current={pathname === to ? "page" : undefined}
              className={pathname === to ? "active" : ""}
            >
              <Icon size={19} />
              <span>{title}</span>
            </Link>
          ))}
        <button onClick={() => setOpen(true)} aria-label="Mais páginas">
          <Menu size={19} />
          <span>Mais</span>
        </button>
      </nav>
    </div>
  );
}
