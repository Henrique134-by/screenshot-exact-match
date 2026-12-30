import { createFileRoute } from "@tanstack/react-router";
import { ReportsPage } from "@/components/shared/section-pages";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/relatorios")({
  head: () => pageHead("Relatórios", "Tenha perspectiva sobre sua evolução financeira."),
  component: ReportsPage,
});
