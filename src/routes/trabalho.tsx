import { createFileRoute } from "@tanstack/react-router";
import { WorkPage } from "@/components/shared/section-pages";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/trabalho")({
  head: () => pageHead("Trabalho", "Acompanhe sua renda do emprego formal, entregas e corridas."),
  component: WorkPage,
});
