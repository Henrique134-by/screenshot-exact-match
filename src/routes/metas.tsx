import { createFileRoute } from "@tanstack/react-router";
import { GoalsPage } from "@/components/shared/section-pages";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/metas")({
  head: () => pageHead("Metas", "Dê direção às suas conquistas financeiras."),
  component: GoalsPage,
});
