import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/shared/section-pages";
import { pageHead } from "@/lib/format";
export const Route = createFileRoute("/configuracoes")({
  head: () => pageHead("Configurações", "Preferências e privacidade do Meu Capital."),
  component: SettingsPage,
});
