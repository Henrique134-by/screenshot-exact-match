import { createFileRoute } from "@tanstack/react-router";
import { AccountsPage } from "@/components/shared/section-pages";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/contas-cartoes")({
  head: () => pageHead("Contas e cartões", "Visualize suas contas, cartões e próximas contas."),
  component: AccountsPage,
});
