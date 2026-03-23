# WATCH BRASIL — SDUI Mobile Frontend

> Guia arquitetural e operacional para desenvolvimento assistido no repositório.

---

## Visão geral

Este projeto implementa uma homepage esportiva em React Native + Expo com arquitetura **Server-Driven UI (SDUI)**.

A API define a estrutura da interface via `GET /shelves?page={n}`. O frontend interpreta esse payload, aplica validação defensiva e resolve a renderização por meio de um **Component Registry**.

**Candidato:** Matheus Caitano Batista  
**Stack principal:** React Native 0.83 · Expo SDK 55 · TypeScript (strict) · TanStack Query · Axios · React Navigation · expo-image · Oswald · Gemini Flash · EAS Build

---

## Escopo deste arquivo

Este documento existe para orientar evolução técnica do projeto e uso de assistentes de código sem introduzir divergências com o estado real do repositório.

Ele **não** substitui o código como fonte final de verdade quando houver detalhe de implementação mais específico.

---

## Documentos de referência válidos

Os documentos realmente versionados hoje no repositório são:

- `README.md` — visão geral, setup e forma de avaliar
- `docs/proposta-tecnica.md` — proposta técnica em Markdown
- `docs/guia-agent-teams-watch-brasil.md` — guia prático de Claude Code / Agent Teams
- `docs/proposta-sdui-watch-brasil-v3.docx` — proposta entregue em formato Word

> Não assumir a existência de `docs/api-spec.yaml`, `docs/sdui-architecture.md` ou `docs/figma-reference.md` enquanto esses arquivos não estiverem versionados.

---

## Princípios que não devem ser quebrados

### 1. Separação de responsabilidades

```text
Containers → não escolhem card
Cards      → não conhecem container nem registry
Registry   → chamado exclusivamente pela HomeScreen
```

### 2. Registry como ponto central

O registry é o único lugar onde a combinação `layout × domain` é resolvida.

### 3. Tokens centralizados

Cores, espaçamentos, tipografia, radius, layout e botão devem continuar centralizados em `src/design-system/tokens/index.ts`.

### 4. Tipagem explícita

Qualquer nova extensão deve priorizar contratos tipados em `src/sdui/types.ts` e evitar duplicação de tipos locais.

### 5. Evolução sem reescrita

A arquitetura deve continuar permitindo:

- novas combinações de card
- novas páginas dirigidas por servidor
- novos estados visuais sem acoplamento entre container e card

---

## Estrutura real do projeto

```text
src/
├── __tests__/
├── api/
├── components/
│   ├── ai/
│   ├── molecules/
│   └── organisms/
├── config/
├── design-system/
│   ├── components/
│   ├── theme/
│   └── tokens/
├── hooks/
├── navigation/
├── screens/
├── sdui/
└── templates/
```

Também existem no repositório:

```text
.claude/agents/
docs/
README.md
CLAUDE.md
```

---

## Arquitetura SDUI

### Fluxo obrigatório

```text
HomeScreen
  → useShelves(page)
  → fetchShelves(page)
  → parseShelves(data)
  → resolveComponent(layout, domain)
  → Container(shelf, renderItem)
```

### Registry — 12 combinações obrigatórias

| Layout | Content | Collection | Team | News |
|---|---|---|---|---|
| Banner | ContentCard | CollectionCard | TeamCard | NewsCard |
| Carousel | ContentCard | CollectionCard | TeamCard | NewsCard |
| List | ContentCard | CollectionCard | TeamCard | NewsCard |

### Contrato conceitual dos containers

```ts
interface ShelfContainerProps {
  shelf: Shelf
  renderItem: (item: ShelfItem) => React.ReactNode
}
```

O container itera sobre `shelf.items` e renderiza `renderItem`. Ele não conhece `domain` nem resolve card.

---

## Navegação

A implementação atual usa uma composição híbrida:

- `DrawerNavigator.tsx` entrega a experiência principal de navegação
- `TabNavigator.tsx` contém as rotas `Football`, `NBA`, `F1` e `MockAll`
- as tabs ficam ocultas visualmente e servem como camada interna de roteamento

### Regra prática

Ao evoluir navegação, preservar o seguinte comportamento:

- título e ícone ativos controlados pelo drawer
- cache e troca de `page` controlados por rota/tab
- rota `MockAll` disponível apenas quando o mock estiver habilitado

---

## Parsing e resiliência

### Regras atuais do parser

- `layout` inválido → shelf descartada
- `domain` inválido → normalizado para `Content`
- `image_url` ausente → string vazia
- item inválido → descartado
- payload não-array → `[]`
- shelves válidas → ordenadas por `position`

### Implicação importante

O registry possui fallback para `GenericCard`, mas esse caminho só é relevante se algum item com `domain` desconhecido chegar até ele. No estado atual, o parser normaliza esse domínio antes.

---

## Dados e cache

### API

- base URL: `https://simple-test-api-s02c.onrender.com`
- timeout: `15000ms`
- endpoint principal: `GET /shelves?page={n}`

### Hook

`useShelves(page)` deve preservar:

- `queryKey: ['shelves', page]`
- `retry: 3`
- `staleTime: 5 * 60 * 1000`

### Mock

O mock atual só entra quando:

- `EXPO_PUBLIC_USE_MOCK=true`
- `page === 4`

---

## Design System

Tokens atuais:

- `colors.brand.primary = #0049C8`
- `colors.brand.accent = #C5023C`
- `colors.neutral.bg = #000000`
- `colors.neutral.surface = #0C0C0C`
- `colors.text.primary = #FAFAFA`
- `colors.text.secondary = #8B949E`
- `spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 }`
- `radius = { sm: 2, md: 4, lg: 8 }`
- `layout.screenPadding = 24`
- `button.height = 46`

### Regra de manutenção

Não espalhar valores visuais equivalentes por `StyleSheet.create` sem necessidade. Quando o valor for um token do sistema, reutilizá-lo.

---

## IA

### Estado atual do repositório

- existe infraestrutura de variável de ambiente para Gemini
- existem componentes `AwdioModal` e `CuriositySheet`
- há trechos comentados em `HomeScreen` aguardando reativação

### Regra prática

Não reativar a feature no fluxo principal sem validar:

1. disponibilidade de cota
2. UX de loading/erro
3. impacto no bundle e no onboarding

---

## Claude Code / agentes

### O que realmente existe versionado

No momento, o repositório publica:

- `.claude/agents/qa-agent.md`

### Como tratar agents adicionais

Você pode usar outros papéis de trabalho na sua sessão local, mas não documente esses agentes como se já estivessem versionados no repositório.

### Regra de coordenação

Não paralelizar mudanças quando houver dependência forte entre arquivos, especialmente em:

```text
src/sdui/types.ts
src/sdui/registry.ts
src/screens/HomeScreen.tsx
```

---

## Checklist antes de alterar arquitetura

1. A mudança respeita a separação entre container, card e registry?
2. A mudança introduz algum acoplamento novo entre UI e parsing?
3. A mudança exige atualizar README, proposta técnica ou guia?
4. A mudança altera comportamento de mock, IA ou navegação?
5. O código continua coerente com `page` 1, 2, 3 e 4?

---

## O que evitar neste projeto

- inventar arquivos canônicos inexistentes
- documentar decisões como definitivas quando ainda são experimentais
- afirmar que o fallback de `GenericCard` cobre o fluxo normal do parser atual
- tratar tabs ocultas como se não existissem
- misturar instruções antigas de stack que não correspondem mais ao `package.json`

---

## Próximas evoluções seguras

- criar `.env.example`
- consolidar a proposta técnica final em PDF/DOCX além do Markdown
- ampliar testes de integração de tela
- decidir se o parser deve preservar `domain` desconhecido ou continuar normalizando
- adicionar documentação de API quando o arquivo realmente for versionado
