import { createFileRoute } from "@tanstack/react-router";
import { FinancePage } from "@/components/shared/section-pages";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/financeiro")({
  head: () => pageHead("Financeiro", "Organize suas receitas e despesas em um espaço pessoal."),
  component: FinancePage,
});
