import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Bike,
  Eye,
  EyeOff,
  CalendarDays,
  BriefcaseBusiness,
  ChevronRight,
} from "lucide-react";
import { PageHeading, DemoNotice, StatCard } from "@/components/shared/page-elements";
import { IncomeChart, EvolutionChart } from "@/components/dashboard/charts";
import { Transactions, UpcomingBills, Goals } from "@/components/dashboard/financial-lists";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/")({
  validateSearch: (search): { mes?: string } =>
    typeof search["mes"] === "string" ? { mes: search["mes"] } : {},
  head: () =>
    pageHead("Dashboard", "Uma visão clara das suas finanças pessoais e atividades profissionais."),
  component: Dashboard,
});
function Dashboard() {
  const [hidden, setHidden] = useState(false);
  const { mes } = Route.useSearch();
  const navigate = Route.useNavigate();
  const previous = mes === "novembro";
  return (
    <>
      <PageHeading
        title="Dashboard"
        description="Sua vida financeira, com mais clareza e controle."
      >
        <button
          className="icon-button visibility-button"
          aria-label={hidden ? "Mostrar valores do resumo" : "Ocultar valores do resumo"}
          onClick={() => setHidden(!hidden)}
        >
          {hidden ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
        <Select
          value={previous ? "novembro" : "dezembro"}
          onValueChange={(value) => navigate({ to: ".", search: { mes: value } })}
        >
          <SelectTrigger aria-label="Mês demonstrativo" className="month-select">
            <CalendarDays size={15} />
            <SelectValue>{previous ? "Novembro, 2026" : "Dezembro, 2026"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dezembro">Dezembro, 2026</SelectItem>
            <SelectItem value="novembro">Novembro, 2026</SelectItem>
          </SelectContent>
        </Select>
      </PageHeading>
      <DemoNotice />
      <div className="stats-grid">
        <StatCard
          label="Saldo total"
          value={previous ? 1015000 : 1248000}
          icon={Wallet}
          trend="18,4% no semestre"
          featured
          hidden={hidden}
        />
        <StatCard
          label="Receitas do mês"
          value={previous ? 490000 : 584000}
          icon={ArrowDownLeft}
          trend="12,8% vs. mês anterior"
          hidden={hidden}
        />
        <StatCard
          label="Despesas do mês"
          value={previous ? 290000 : 321000}
          icon={ArrowUpRight}
          trend="8,2% vs. mês anterior"
          negative
          hidden={hidden}
        />
        <StatCard
          label="Lucro das entregas"
          value={previous ? 134000 : 168000}
          icon={Bike}
          trend="21,7% vs. mês anterior"
          hidden={hidden}
        />
      </div>
      <div className="work-strip">
        <span className="work-strip-icon">
          <BriefcaseBusiness size={18} />
        </span>
        <div>
          <strong>Salário do posto</strong>
          <span>Emprego formal · Escala 12×36 · Exemplo</span>
        </div>
        <strong className="work-strip-value">{hidden ? "R$ ••••••" : "R$ 3.200,00"}</strong>
        <Link to="/trabalho">
          Ver trabalho <ChevronRight size={14} />
        </Link>
      </div>
      <div className="charts-grid">
        <IncomeChart previous={previous} />
        <EvolutionChart previous={previous} />
      </div>
      <div className="details-grid">
        <Transactions />
        <UpcomingBills />
      </div>
      <Goals />
    </>
  );
}
