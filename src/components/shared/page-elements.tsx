import { Info, ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { formatMoney } from "@/lib/format";
export function PageHeading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">SEU ESPAÇO FINANCEIRO</div>
        <h1>
          {title}
          <span className="heading-dot">.</span>
        </h1>
        <p>{description}</p>
      </div>
      {children && <div className="heading-controls">{children}</div>}
    </div>
  );
}
export function DemoNotice() {
  return (
    <div className="demo-notice">
      <Info size={15} />
      <span>
        Você está explorando o Meu Capital. <strong>Todos os valores são exemplos</strong> e não
        representam suas finanças.
      </span>
      <span className="notice-tag">FASE 1</span>
    </div>
  );
}
export function SectionTitle({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-title">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  negative = false,
  featured = false,
  hidden = false,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  trend: string;
  negative?: boolean;
  featured?: boolean;
  hidden?: boolean;
}) {
  return (
    <div className={`stat-card ${featured ? "featured" : ""}`}>
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon ${negative ? "negative" : ""}`}>
          <Icon size={18} />
        </span>
      </div>
      <div className="stat-value">{hidden ? "R$ ••••••" : formatMoney(value)}</div>
      <div className="stat-bottom">
        <span className={negative ? "trend muted-trend" : "trend"}>
          {negative ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />} {trend}
        </span>
        <span className="example-label">Exemplo</span>
      </div>
    </div>
  );
}
