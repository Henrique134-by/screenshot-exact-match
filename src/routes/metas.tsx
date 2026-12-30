import { createFileRoute } from "@tanstack/react-router";
import { GoalsPage } from "@/components/shared/goals-real";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/metas")({
  head: () => pageHead("Metas", "Dê direção às suas conquistas financeiras."),
  component: GoalsPage,
});
