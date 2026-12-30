import { Link } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Bike,
  Fuel,
  ShieldCheck,
  CreditCard,
  Target,
  ChartNoAxesCombined,
  LockKeyhole,
  Globe,
  CalendarDays,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { PageHeading, DemoNotice, StatCard, SectionTitle } from "./page-elements";
import { Transactions, UpcomingBills, Goals } from "@/components/dashboard/financial-lists";
import { IncomeChart, EvolutionChart } from "@/components/dashboard/charts";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export function FinancePage() {
  return (
    <>
      <PageHeading
        title="Financeiro"
        description="Organize suas entradas e saídas. Encontre seu equilíbrio."
      />
      <DemoNotice />
      <div className="three-stats">
        <StatCard
          label="Receitas do mês"
          value={584000}
          icon={ArrowDownLeft}
          trend="Receitas de exemplo"
        />
        <StatCard
          label="Despesas do mês"
          value={321000}
          icon={ArrowUpRight}
          trend="Despesas de exemplo"
          negative
        />
        <StatCard
          label="Resultado do mês"
          value={263000}
          icon={Wallet}
          trend="Resultado de exemplo"
          featured
        />
      </div>
      <Transactions full />
      <div className="phase-info">
        <ShieldCheck size={21} />
        <div>
          <h3>Um lugar para cada movimentação</h3>
          <p>
            O cadastro de receitas, despesas e transferências estará disponível em uma próxima fase,
            com acesso privado e armazenamento seguro.
          </p>
        </div>
      </div>
    </>
  );
}
export function WorkPage() {
  return (
    <>
      <PageHeading title="Trabalho" description="O valor do seu esforço, visto de perto." />
      <DemoNotice />
      <div className="three-stats">
        <StatCard
          label="Salário do posto"
          value={320000}
          icon={BriefcaseBusiness}
          trend="Emprego formal · Exemplo"
          featured
        />
        <StatCard
          label="Receita de entregas e corridas"
          value={264000}
          icon={Bike}
          trend="Receita bruta · Exemplo"
        />
        <StatCard label="Lucro operacional" value={168000} icon={Wallet} trend="Lucro de exemplo" />
      </div>
      <div className="two-columns">
        <section className="panel feature-panel">
          <span className="feature-icon">
            <BriefcaseBusiness size={26} />
          </span>
          <h2>Emprego formal</h2>
          <p>Sua renda fixa como ponto de partida.</p>
          <div className="information-row">
            <span>Escala de trabalho</span>
            <strong>12×36</strong>
          </div>
          <div className="information-row">
            <span>Salário demonstrativo</span>
            <strong>R$ 3.200,00</strong>
          </div>
          <div className="panel-footnote">Exemplo visual · Sem escala cadastrada</div>
        </section>
        <section className="panel feature-panel">
          <span className="feature-icon">
            <Bike size={26} />
          </span>
          <h2>Entregas e corridas</h2>
          <p>Uma visão dedicada às suas atividades no iFood e na 99.</p>
          <div className="information-row">
            <span>Receita bruta de exemplo</span>
            <strong>R$ 2.640,00</strong>
          </div>
          <div className="information-row">
            <span>Custos de exemplo</span>
            <strong>R$ 960,00</strong>
          </div>
          <div className="panel-footnote">
            Sem conexão com plataformas · Cálculos reais em fase futura
          </div>
        </section>
      </div>
    </>
  );
}
export function VehiclesPage() {
  return (
    <>
      <PageHeading title="Veículos" description="Cuide de quem te acompanha em cada conquista." />
      <DemoNotice />
      <div className="two-columns">
        <section className="panel feature-panel">
          <span className="feature-icon">
            <Bike size={29} />
          </span>
          <div className="flex items-center justify-between gap-3">
            <h2>Moto de trabalho</h2>
            <span className="demo-pill">Veículo de exemplo</span>
          </div>
          <p>Seu parceiro nas entregas e corridas.</p>
          <div className="information-row">
            <span>Combustível no mês</span>
            <strong>R$ 480,00</strong>
          </div>
          <div className="information-row">
            <span>Manutenção no mês</span>
            <strong>R$ 180,00</strong>
          </div>
          <div className="information-row">
            <span>Quilometragem demonstrativa</span>
            <strong>1.240 km</strong>
          </div>
        </section>
        <section className="panel empty-panel">
          <Fuel size={36} />
          <h2>Cada quilômetro importa</h2>
          <p>
            Em uma próxima fase, acompanhe abastecimentos, manutenção e custos por quilômetro para
            conhecer o lucro real do seu trabalho.
          </p>
          <Link to="/trabalho" className="secondary-link">
            Explorar trabalho <ChevronRight size={16} />
          </Link>
        </section>
      </div>
    </>
  );
}
export function AccountsPage() {
  return (
    <>
      <PageHeading
        title="Contas e cartões"
        description="Seu dinheiro organizado, sem perder nada de vista."
      />
      <DemoNotice />
      <div className="two-columns">
        <section className="panel feature-panel">
          <SectionTitle title="Suas contas" subtitle="Saldos demonstrativos" />
          <div className="account-row">
            <span className="feature-icon">
              <Wallet size={22} />
            </span>
            <div>
              <strong>Conta principal</strong>
              <span>Conta de exemplo</span>
            </div>
            <strong>R$ 5.980,00</strong>
          </div>
          <div className="account-row">
            <span className="feature-icon">
              <ShieldCheck size={22} />
            </span>
            <div>
              <strong>Reserva financeira</strong>
              <span>Conta de exemplo</span>
            </div>
            <strong>R$ 6.500,00</strong>
          </div>
        </section>
        <section className="premium-credit-card">
          <CreditCard size={28} />
          <span>CARTÃO DEMONSTRATIVO</span>
          <strong>Meu Capital</strong>
          <div className="card-number">•••• &nbsp; •••• &nbsp; •••• &nbsp; 0000</div>
          <div className="flex justify-between">
            <span>Fatura de exemplo</span>
            <strong>R$ 642,80</strong>
          </div>
          <p>Sem vínculo com banco ou cartão real</p>
        </section>
      </div>
      <UpcomingBills />
    </>
  );
}
export function GoalsPage() {
  return (
    <>
      <PageHeading
        title="Metas"
        description="Transforme planos em direção. E direção em conquistas."
      />
      <DemoNotice />
      <div className="goal-intro">
        <span className="feature-icon">
          <Target size={30} />
        </span>
        <div>
          <h2>O futuro começa com um objetivo.</h2>
          <p>
            Veja como suas metas poderão acompanhar sua evolução. Os objetivos abaixo são apenas
            exemplos.
          </p>
        </div>
      </div>
      <Goals full />
    </>
  );
}
export function ReportsPage() {
  return (
    <>
      <PageHeading
        title="Relatórios"
        description="Mais perspectiva para tomar melhores decisões."
      />
      <DemoNotice />
      <div className="charts-grid">
        <IncomeChart />
        <EvolutionChart />
      </div>
      <section className="panel feature-panel">
        <SectionTitle
          title="Seu mês em perspectiva"
          subtitle="Resumo demonstrativo de dezembro de 2026"
        />
        <div className="report-grid">
          <div>
            <ArrowDownLeft size={23} />
            <span>Receitas de exemplo</span>
            <strong>R$ 5.840,00</strong>
          </div>
          <div>
            <ArrowUpRight size={23} />
            <span>Despesas de exemplo</span>
            <strong>R$ 3.210,00</strong>
          </div>
          <div>
            <ChartNoAxesCombined size={23} />
            <span>Resultado de exemplo</span>
            <strong>R$ 2.630,00</strong>
          </div>
        </div>
        <div className="panel-footnote">
          Filtros completos e exportação serão adicionados em uma fase futura.
        </div>
      </section>
    </>
  );
}
export function SettingsPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate({ to: "/" });
  }

  return (
    <>
      <PageHeading title="Configurações" description="Um espaço pensado para você, do seu jeito." />
      <div className="two-columns">
        <section className="panel feature-panel">
          <SectionTitle title="Preferências do aplicativo" subtitle="Padrões da fundação visual" />
          <div className="settings-row">
            <Globe size={20} />
            <div>
              <strong>Idioma e moeda</strong>
              <span>Português brasileiro · Real (BRL)</span>
            </div>
          </div>
          <div className="settings-row">
            <CalendarDays size={20} />
            <div>
              <strong>Data e fuso horário</strong>
              <span>DD/MM/AAAA · America/Sao_Paulo</span>
            </div>
          </div>
          <div className="settings-row">
            <Wallet size={20} />
            <div>
              <strong>Aparência</strong>
              <span>Grafite e verde esmeralda</span>
            </div>
          </div>
        </section>
        <section className="panel feature-panel">
          <span className="feature-icon">
            <LockKeyhole size={26} />
          </span>
          <h2>Sua conta</h2>
          <p>{user?.email ?? "Sessão ativa"}</p>
          <div className="panel-footnote">
            Seus dados são privados e protegidos por autenticação.
          </div>
          <Button variant="outline" onClick={handleSignOut} className="sign-out-button">
            <LogOut size={16} /> Sair da conta
          </Button>
        </section>
      </div>
    </>
  );
}
