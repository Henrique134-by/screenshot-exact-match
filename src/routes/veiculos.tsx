import { createFileRoute } from "@tanstack/react-router";
import { VehiclesPage } from "@/components/shared/section-pages";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/veiculos")({
  head: () => pageHead("Veículos", "Conheça os custos dos veículos que acompanham seu trabalho."),
  component: VehiclesPage,
});
