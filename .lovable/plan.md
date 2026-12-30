# Plano — Fase 1 do Meu Capital

## Objetivo e limites
Criar a fundação visual de um aplicativo financeiro pessoal premium, com páginas navegáveis e excelente experiência em celulares e computadores.

Nesta fase, não conectar banco de dados, implementar autenticação, persistir transações ou executar cálculos financeiros complexos. A interface não deve ser usada para informações financeiras reais até a implementação da proteção de acesso e do armazenamento privado.

## Ponto de partida
O projeto ainda não tem aplicativo; a inspeção encontrou somente a configuração inicial do repositório. Não há funcionalidades existentes que precisem ser alteradas.

## 1. Fundação visual
- Definir cores grafite, carvão e verde esmeralda, com vermelho discreto para despesas.
- Estabelecer tipografia, espaçamentos, bordas, sombras e estados de foco consistentes.
- Criar uma identidade sofisticada de banco digital, sem aparência genérica de painel administrativo.
- Aplicar português brasileiro, moeda no formato R$ 1.234,56 e datas DD/MM/AAAA.
- Usar animações discretas e respeitar a preferência por movimento reduzido.

## 2. Estrutura e navegação
- Cabeçalho e identidade Meu Capital.
- Barra lateral no computador com indicação da página atual.
- Navegação compacta no celular e menu para acesso a todas as páginas.
- Área principal com título, descrição e conteúdo específico para cada página.
- Navegação funcional por endereço, incluindo acesso direto e voltar/avançar do navegador.

## 3. Dashboard
Apresentar uma visão financeira demonstrativa com:
- Saldo total, receitas mensais e despesas mensais.
- Lucro operacional das entregas e salário do posto.
- Gráfico de receitas e despesas.
- Gráfico de evolução financeira.
- Últimas movimentações, próximas contas e progresso das metas.

Os valores serão exemplos estáticos, com aviso visível de “Modo demonstrativo — dados de exemplo” e identificação nos blocos financeiros. Não haverá integração com iFood, 99 ou contas bancárias, nem indicação de que os valores são reais. Gráficos terão legendas e valores acessíveis.

## 4. Páginas iniciais
Criar conteúdo visual próprio para:
- Dashboard.
- Financeiro.
- Trabalho.
- Veículos.
- Contas e cartões.
- Metas.
- Relatórios.
- Configurações.

As páginas terão cabeçalho, estrutura visual e estados informativos coerentes com sua finalidade, sem formulários que aparentem salvar dados reais. Entregas e corridas aparecerão no contexto de Trabalho nesta fase, preservando o escopo de oito páginas solicitado; uma página dedicada poderá ser criada em fase posterior.

## 5. Interações permitidas
- Todos os itens de navegação devem abrir a página correspondente.
- Menu móvel deve abrir, fechar e fechar após a seleção.
- Controles de visualização, quando presentes, devem produzir uma mudança visível e restrita aos exemplos.
- Não exibir botões de cadastro, pagamento, importação ou lançamento sem uma ação implementada.
- Nenhuma interação deve gravar informações financeiras no navegador ou em um serviço externo.

## Detalhes técnicos
A estrutura web padrão disponível neste projeto é TanStack Start com React e TypeScript, em vez de um aplicativo Vite independente. Manter React, TypeScript, Tailwind, componentes compatíveis com shadcn/ui e Lucide, sem introduzir bibliotecas sem necessidade. A diferença ficará restrita à estrutura e navegação fornecidas pela plataforma; Supabase não será conectado nesta fase.

Organização prevista:
```text
src/
  routes/
    __root.tsx
    index.tsx
    financeiro.tsx
    trabalho.tsx
    veiculos.tsx
    contas-cartoes.tsx
    metas.tsx
    relatorios.tsx
    configuracoes.tsx
  components/
    layout/       — barra lateral, cabeçalho e menu móvel
    dashboard/    — indicadores, gráficos e listas
    shared/       — títulos, avisos e estados informativos
    ui/           — elementos visuais reutilizáveis
  data/           — exemplos estáticos identificados
  lib/            — formatação de moeda e datas
  styles.css
AGENTS.md         — decisões de organização técnica
roadmap.md        — tarefas da fase
```

Arquivos gerados de navegação ficarão sob responsabilidade da plataforma. Regras de negócio e acesso a dados permanecerão fora das páginas quando forem introduzidos nas fases seguintes.

## Verificação e entrega
- Verificar os erros de compilação após as alterações.
- Conferir visualmente o dashboard no computador e no celular.
- Exercitar a navegação de todas as páginas e o menu móvel.
- Conferir legibilidade, foco de teclado, ausência de cortes na tela e identificação dos exemplos.
- Entregar a lista dos arquivos criados e dos componentes desenvolvidos, indicando o que foi verificado.

## Fora desta fase
Autenticação de proprietário único, RLS, armazenamento financeiro, integração com plataformas, lançamentos, transferências, cálculos de lucro real e exportação de relatórios. Esses recursos serão tratados em etapas futuras, antes de utilizar o aplicativo com dados reais.
