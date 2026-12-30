import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Bike,
  ShoppingBag,
  Fuel,
  ChevronRight,
  ShieldCheck,
  Plane,
  Target,
} from "lucide-react";
import { demoTransactions, demoBills, demoGoals } from "@/data/demo";
import { formatMoney } from "@/lib/format";
import { SectionTitle } from "@/components/shared/page-elements";
const icons = { work: BriefcaseBusiness, delivery: Bike, shopping: ShoppingBag, fuel: Fuel };
export function Transactions({ full = false }: { full?: boolean }) {
  return (
    <section className="panel transactions-panel">
      <SectionTitle title="Últimas movimentações" subtitle="Cada entrada e saída, em um só lugar">
        {!full && (
          <Link to="/financeiro" className="text-link">
            Ver todas <ArrowUpRight size={14} />
          </Link>
        )}
      </SectionTitle>
      <div className="table-labels">
        <span>DESCRIÇÃO</span>
        <span>DATA</span>
        <span>VALOR</span>
      </div>
      <div>
        {demoTransactions.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons];
          return (
            <div className="transaction-row" key={item.title}>
              <span className={`transaction-icon ${item.kind === "income" ? "income" : ""}`}>
                <Icon size={18} />
              </span>
              <div className="transaction-description">
                <strong>{item.title}</strong>
                <span>{item.category}</span>
              </div>
              <span className="transaction-date">{item.date}</span>
              <span className={`transaction-value ${item.kind === "income" ? "positive" : ""}`}>
                {item.amount > 0 ? "+ " : "− "}
                {formatMoney(Math.abs(item.amount))}
              </span>
            </div>
          );
        })}
      </div>
      <div className="panel-footnote">Movimentações demonstrativas · Não são lançamentos reais</div>
    </section>
  );
}
export function UpcomingBills() {
  return (
    <section className="panel bills-panel">
      <SectionTitle title="Próximas contas">
        <Link to="/contas-cartoes" aria-label="Ver contas e cartões" className="icon-link">
          <ArrowUpRight size={18} />
        </Link>
      </SectionTitle>
      <p className="bills-subtitle">Planeje hoje. Respire tranquilo amanhã.</p>
      {demoBills.map((item) => (
        <div className="bill-row" key={item.title}>
          <span className="bill-date">
            <strong>{item.date.split(" ")[0]}</strong>
            <span>DEZ</span>
          </span>
          <div>
            <strong>{item.title}</strong>
            <span>{item.category}</span>
          </div>
          <strong className="bill-value">{formatMoney(item.amount)}</strong>
        </div>
      ))}
      <div className="bill-total">
        <span>
          Total previsto <span className="example-label">· Exemplo</span>
        </span>
        <strong>R$ 899,10</strong>
      </div>
    </section>
  );
}
export function Goals({ full = false }: { full?: boolean }) {
  return (
    <section className={`panel goals-panel ${full ? "full-goals" : ""}`}>
      <SectionTitle
        title="Um passo mais perto"
        subtitle="Suas metas dão propósito a cada conquista"
      >
        {!full && (
          <Link to="/metas" className="text-link">
            Ver metas <ChevronRight size={15} />
          </Link>
        )}
      </SectionTitle>
      <div className="goal-grid">
        {demoGoals.map((goal) => {
          const Icon = goal.icon === "shield" ? ShieldCheck : goal.icon === "bike" ? Bike : Plane;
          return (
            <div className="goal-card" key={goal.title}>
              <div className="goal-heading">
                <span className="goal-icon">
                  <Icon size={19} />
                </span>
                <span className="goal-percent">{goal.progress}%</span>
              </div>
              <h3>{goal.title}</h3>
              <p>{goal.subtitle}</p>
              <div
                className="progress-track"
                role="progressbar"
                aria-label={`${goal.title} — exemplo`}
                aria-valuenow={goal.progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div style={{ width: `${goal.progress}%` }} />
              </div>
              <div className="goal-values">
                <strong>{formatMoney(goal.current)}</strong>
                <span>de {formatMoney(goal.target)}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="panel-footnote">
        <Target size={12} /> Metas e valores de exemplo
      </div>
    </section>
  );
}
