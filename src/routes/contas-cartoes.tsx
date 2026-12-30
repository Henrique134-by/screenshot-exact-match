import { createFileRoute } from "@tanstack/react-router";
import { AccountsSection } from "@/components/shared/accounts-contributions";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/contas-cartoes")({
  head: () => pageHead("Contas e cartões", "Visualize suas contas, cartões e próximas contas."),
  component: AccountsSection,
});
