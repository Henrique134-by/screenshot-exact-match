import { chartMonths, monthlyExpenses, monthlyIncome } from "@/data/demo";
import { SectionTitle } from "@/components/shared/page-elements";
export function IncomeChart({ previous = false }: { previous?: boolean }) {
  return (
    <section className="panel chart-panel">
      <SectionTitle title="Receitas e despesas" subtitle="Uma visão do seu equilíbrio financeiro">
        <span className="example-label">Exemplo</span>
      </SectionTitle>
      <div className="chart-legend">
        <span>
          <i className="legend-income" />
          Receitas
        </span>
        <span>
          <i className="legend-expense" />
          Despesas
        </span>
      </div>
      <div
        className="bar-chart"
        role="img"
        aria-label="Gráfico demonstrativo de receitas e despesas de julho a dezembro de 2026. Receitas entre 4.100 e 5.840 reais; despesas entre 2.600 e 3.500 reais."
      >
        <div className="chart-y">
          <span>R$ 6 mil</span>
          <span>R$ 4 mil</span>
          <span>R$ 2 mil</span>
          <span>R$ 0</span>
        </div>
        <div className="bar-plot">
          <div className="grid-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="bar-groups">
            {chartMonths.map((month, index) => (
              <div className="bar-group" key={month}>
                <div className="bar-pair">
                  <div
                    className="income-bar"
                    title={`${month}: receita de R$ ${monthlyIncome[index]}`}
                    style={{
                      height: `${((monthlyIncome[index] ?? 0) / 6500) * (previous ? 86 : 100)}%`,
                    }}
                  />
                  <div
                    className="expense-bar"
                    title={`${month}: despesa de R$ ${monthlyExpenses[index]}`}
                    style={{
                      height: `${((monthlyExpenses[index] ?? 0) / 6500) * (previous ? 90 : 100)}%`,
                    }}
                  />
                </div>
                <span>{month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function EvolutionChart({ previous = false }: { previous?: boolean }) {
  return (
    <section className="panel chart-panel">
      <SectionTitle title="Evolução financeira" subtitle="Seu patrimônio ao longo do tempo">
        <span className="example-label">Exemplo</span>
      </SectionTitle>
      <div className="evolution-summary">
        <strong>{previous ? "R$ 10.150,00" : "R$ 12.480,00"}</strong>
        <span>
          +18,4% <span>no semestre</span>
        </span>
      </div>
      <div
        className="line-chart"
        role="img"
        aria-label="Gráfico demonstrativo de patrimônio crescente no semestre, de 6.500 reais a 12.480 reais."
      >
        <div className="chart-y">
          <span>R$ 15 mil</span>
          <span>R$ 10 mil</span>
          <span>R$ 5 mil</span>
        </div>
        <div className="line-plot">
          <svg viewBox="0 0 500 160" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="evolution-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity=".2" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="chart-grid" d="M0 10H500 M0 75H500 M0 140H500" />
            <path
              fill="url(#evolution-fill)"
              d="M0 122 C40 122 55 98 95 103 S155 85 195 88 S255 47 295 59 S355 60 395 34 S455 30 500 12 V160 H0 Z"
            />
            <path
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.5"
              d="M0 122 C40 122 55 98 95 103 S155 85 195 88 S255 47 295 59 S355 60 395 34 S455 30 500 12"
            />
            <circle cx="495" cy="14" r="4" fill="var(--primary)" />
          </svg>
          <div className="line-months">
            {chartMonths.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
