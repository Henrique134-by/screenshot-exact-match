/** All example monetary amounts are integer centavos, never persisted. */
export function formatMoney(centavos: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    centavos / 100,
  );
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Meu Capital` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Meu Capital` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
