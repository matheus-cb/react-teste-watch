# Watch Brasil — SDUI Mobile Frontend

![React Native](https://img.shields.io/badge/React_Native-Expo_SDK_55-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![Tests](https://img.shields.io/badge/Tests-74_passing-brightgreen)
![Architecture](https://img.shields.io/badge/Architecture-SDUI-orange)

> Plataforma de streaming esportivo com arquitetura **Server-Driven UI** em React Native + Expo.

**Candidato:** Matheus Caitano Batista
**Stack:** React Native 0.83 · Expo SDK 55 · TypeScript (strict) · React Query · Axios · React Navigation

---

## Arquitetura SDUI

O backend define a estrutura da interface via `GET /shelves?page={n}`. O frontend é um renderizador dinâmico que interpreta a resposta e compõe a homepage sem deploy para mudanças de layout.

```
HomeScreen
  → useShelves(page)              // React Query, cache por aba
  → parser.ts                     // JSON → Shelf[] com validação defensiva
  → registry.resolveComponent()   // layout × domain → Card + variant
  → Container(shelf, renderItem)  // Container nunca conhece o card
```

### Component Registry — 12 combinações

| Layout   | Content     | Collection     | Team     | News     |
|----------|-------------|----------------|----------|----------|
| Banner   | ContentCard | CollectionCard | TeamCard | NewsCard |
| Carousel | ContentCard | CollectionCard | TeamCard | NewsCard |
| List     | ContentCard | CollectionCard | TeamCard | NewsCard |

**Separação absoluta:**
- Containers nunca importam cards
- Cards nunca importam registry ou containers
- Registry chamado exclusivamente pela HomeScreen

---

## Design System

Tokens centralizados em `src/design-system/tokens/index.ts`:

| Token | Valores |
|---|---|
| colors.brand | primary `#0049C8` · accent `#C5023C` |
| colors.neutral | bg `#000000` · surface `#0C0C0C` |
| colors.text | primary `#FAFAFA` · secondary `#8B949E` |
| spacing | xs=4 · sm=8 · md=16 · lg=24 · xl=32 |
| radius | sm=2 · md=4 · lg=8 |
| typography | Oswald (Light, Regular, Medium, Bold) |
| button | paddingVertical=6 · paddingHorizontal=32 · height=46 |

Atoms: `Text`, `Image`, `Badge`, `Icon`, `Skeleton`, `Pressable`, `MoreButton`, `Toast`

---

## Estrutura de Pastas

```
watch-brasil/
├── src/
│   ├── design-system/
│   │   ├── tokens/          # Cores, espaçamentos, tipografia, radius, layout, button
│   │   ├── theme/           # ToastProvider
│   │   └── components/
│   │       └── atoms/       # Text, Image, Badge, Icon, Skeleton, MoreButton, Toast
│   ├── components/
│   │   ├── molecules/       # Cards: ContentCard, CollectionCard, TeamCard, NewsCard, GenericCard
│   │   ├── organisms/       # Shelves, AppBar, SportDrawer
│   │   └── ai/              # CuriositySheet, AwdioModal
│   ├── sdui/
│   │   ├── types.ts         # Contratos centrais (ShelfLayout, ItemDomain, CardProps)
│   │   ├── registry.ts      # Component Registry — 12 combinações
│   │   ├── parser.ts        # JSON → TypeScript com validação defensiva
│   │   └── mockData.ts      # Mock das 12 combinações para desenvolvimento
│   ├── api/                 # Axios client com timeout 15s e interceptor de erro
│   ├── hooks/               # useShelves, useCuriosity, useToast
│   ├── services/ai/         # AIService, GeminiAdapter, MockAdapter
│   ├── navigation/          # TabNavigator, DrawerNavigator (custom)
│   ├── screens/             # HomeScreen
│   ├── templates/           # HomeTemplate
│   ├── config/              # env.ts (variáveis de ambiente)
│   └── __tests__/           # Suite de testes (74 testes)
│       ├── unit/            # Parser, Registry, Tokens, Atoms
│       └── helpers/         # Factories e wrappers reutilizáveis
├── .claude/
│   ├── agents/              # Configuração dos agents Claude Code
│   └── tasks/               # Status e blockers entre agents
├── CLAUDE.md                # Fonte da verdade arquitetural
└── README.md                # Este arquivo
```

---

## Setup

### Pré-requisitos

| Ferramenta | Versão mínima | Verificar |
|---|---|---|
| Node.js | 18+ | `node --version` |
| npm | 9+ | `npm --version` |
| Expo Go | Mais recente | App Store / Play Store |

### Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente (opcional — para IA)
cp .env.example .env
# Editar EXPO_PUBLIC_GEMINI_API_KEY
```

> **Nota de segurança:** O prefixo `EXPO_PUBLIC_` embute a variável no bundle
> do cliente. Em produção, as chamadas de IA devem passar por um proxy backend.

### Rodando o projeto

```bash
npx expo start          # Expo Go via QR Code
npx expo run:android    # Emulador Android
```

### Build de distribuição

```bash
# APK de produção (dados reais da API)
eas build --platform android --profile preview

# APK de desenvolvimento (mock ativo — todas as 12 combinações)
eas build --platform android --profile mock

# Bundle para Play Store
eas build --platform android --profile production
```

### Download do APK

| Plataforma | Versão | Perfil | Link |
|---|---|---|---|
| Android | 1.0.0 | Produção (dados reais) | [Download APK](https://expo.dev/accounts/matheuscb/projects/watch-brasil/builds/1b3ff284-0ee1-44bf-8894-20d84e7e19c7) |
| Android | 1.0.0 | Desenvolvimento (mock) | [Download APK](https://expo.dev/accounts/matheuscb/projects/watch-brasil/builds/859f453a-d8e0-4740-aeb3-57bddfacf3dc) |

> **Produção:** conecta na API real (Futebol, NBA, F1)
> **Desenvolvimento:** ativa a aba "Mock" com todas as 12 combinações de componentes para visualização completa

> Instalar no Android:
> 1. Baixar o APK no celular
> 2. Ativar "Instalar de fontes desconhecidas" nas configurações
> 3. Abrir o arquivo APK

---

## Ambiente Claude Code

Este projeto está configurado para desenvolvimento assistido com
[Claude Code](https://claude.ai/code) — CLI da Anthropic para
desenvolvimento de software com IA.

### Pré-requisitos

```bash
# Instalar Claude Code
npm install -g @anthropic-ai/claude-code

# Verificar versão (mínimo 2.1.32 para Agent Teams)
claude --version
```

### Configuração do Projeto

O arquivo `CLAUDE.md` na raiz define:
- Arquitetura SDUI e regras imutáveis
- Contratos de interface (CardProps, ShelfContainerProps)
- Escopos de responsabilidade por camada
- Tokens do Design System
- Fluxo de dados completo

O Claude Code lê este arquivo automaticamente ao iniciar,
garantindo contexto arquitetural consistente em todas as sessões.

### Agent Teams

O projeto suporta **Agent Teams** — múltiplos agents trabalhando
em paralelo em escopos isolados, acelerando o desenvolvimento.

Para habilitar:

```bash
# Via settings.json
mkdir -p ~/.claude
echo '{"env": {"CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"}}' \
  > ~/.claude/settings.json
```

### Agents Configurados

| Agent | Escopo | Arquivo de configuração |
|---|---|---|
| `@qa-agent` | `src/__tests__/` — criar e manter testes | `.claude/agents/qa-agent.md` |

### Iniciando uma sessão

```bash
cd watch-brasil

# Sessão padrão
claude

# Sem confirmações (recomendado para tarefas longas)
claude --dangerously-skip-permissions
```

### Documentação de Implementação

O arquivo `guia-agent-teams-watch-brasil.md` na raiz do repositório
contém o guia completo de implementação com:

- Fluxo de fases do projeto (F1 → F6)
- Prompts prontos para cada fase
- Regras de dependência entre agents
- Checklist antes de cada fase
- Estimativa de tokens e custo por fase

> **Leitura recomendada** antes de iniciar qualquer sessão de desenvolvimento
> para entender as decisões arquiteturais e o contexto completo do projeto.

### Fluxo de Desenvolvimento com Agents

```
Fase 1: Setup (sessão única)
  → src/sdui/types.ts, estrutura de pastas, navegação

Fase 2: Base paralela (@design-system-agent || @data-agent)
  → Tokens, atoms || Parser, Axios, React Query

Fase 3: Registry (sessão única — NUNCA paralelo)
  → src/sdui/registry.ts — ponto central da arquitetura

Fase 4: Componentes paralelos (@cards-agent || @containers-agent)
  → Cards com 3 variants || Containers agnósticos

Fase 5: Integração (sessão única)
  → HomeScreen conecta tudo

Fase 6: IA + Testes (@ai-agent || @qa-agent)
  → Features de IA || Suite de testes
```

---

## Testes

```bash
npm test                # Rodar todos os testes
npm run test:watch      # Modo watch
npm run test:coverage   # Relatório de cobertura
npm run test:ci         # Modo CI
```

### Rodando testes específicos

```bash
# Apenas parser e registry
npm test -- --testPathPattern="unit/(parser|registry)"

# Apenas design system
npm test -- --testPathPattern="unit/(tokens|atoms)"

# Com cobertura de um arquivo específico
npm test -- --testPathPattern="parser" --coverage

# Modo watch para desenvolvimento
npm run test:watch
```

### Cobertura atual

| Arquivo | Statements | Branches | Functions | Lines |
|---|---|---|---|---|
| registry.ts | 100% | 100% | 100% | 100% |
| parser.ts | 94% | 83% | 100% | 94% |
| tokens | 100% | — | 100% | 100% |

### Fases de teste implementadas

- **T1** Setup: jest-expo, mocks globais, helpers (makeMockItem, renderWithProviders)
- **T2** Unit: parser (18 casos), registry (18 casos — 12 combinações + fallbacks)
- **T3** Unit: tokens (13 casos), atoms (25 casos — Text, Badge, Skeleton, Icon, MoreButton)

---

## Funcionalidades

### Navegação por esporte
Drawer lateral com 3 categorias: Futebol (page=1), NBA (page=2), Fórmula 1 (page=3).
Cada aba tem cache independente via React Query (`queryKey: ['shelves', page]`).

### Pull-to-refresh
Arrastar a tela para baixo recarrega os dados da aba ativa.

### Estados de UI
- **Loading** — Skeletons animados preservando o layout
- **Sucesso** — Fade-in das shelves (500ms)
- **Erro** — ErrorState com botão "Tentar Novamente" + Toast de notificação
- **Vazio** — EmptyShelf com ícone e mensagem "Em breve"

### Ouvir no Awdio
Botão no drawer redireciona para awdio.com.br via modal de confirmação.

### Funcionalidades de IA (em desenvolvimento)
CuriositySheet: ao fazer long press em qualquer card, exibe curiosidade
gerada por IA sobre aquele conteúdo. Desabilitado temporariamente (cota Gemini).
Para reativar: `src/config/env.ts` → ver comentários TODO.

---

## Resiliência

| Situação | Comportamento |
|---|---|
| Layout desconhecido | Shelf filtrada antes do registry |
| Domain desconhecido | Registry retorna GenericCard |
| items: [] | Container renderiza EmptyShelf |
| image_url ausente | Atom Image renderiza placeholder |
| API indisponível | ErrorState com retry + Toast |
| Fontes com falha | App carrega sem travar (fallback) |

---

## Mock Data (desenvolvimento)

Para visualizar todas as 12 combinações de componentes:
```typescript
// src/config/env.ts
useMock: true  // ← ativar
```

Acessar aba "Mock" no drawer. Cobre todas as combinações layout × domain.

> **Atenção:** manter `useMock: false` antes de qualquer commit.

---

## API

**Base URL:** `https://simple-test-api-s02c.onrender.com`

**Endpoint:** `GET /shelves?page={n}`

> A API é hospedada no Render (free tier) — o primeiro carregamento pode
> demorar 10-15s (cold start). Os skeletons de loading cobrem esse período.

---

## Contribuindo

### Regras arquiteturais (imutáveis)

Antes de qualquer modificação, ler o `CLAUDE.md`. As regras críticas:

1. **Registry** → chamado apenas pela `HomeScreen`
2. **Containers** → não importam cards nem registry
3. **Cards** → não importam containers nem registry
4. **`CardProps`** → interface imutável (item + variant + onLongPress?)
5. **Tokens** → nenhum valor visual hardcoded fora de `tokens/index.ts`

### Adicionando uma nova combinação

```typescript
// 1. Adicionar tipo em types.ts (se novo domain/layout)
type ItemDomain = 'News' | 'Content' | 'Collection' | 'Team' | 'NovoTipo'

// 2. Criar card em molecules/ implementando CardProps
export function NovoCard({ item, variant }: CardProps) { ... }

// 3. Registrar em registry.ts
'Banner_NovoTipo': { Component: NovoCard, variant: 'banner' },
'Carousel_NovoTipo': { Component: NovoCard, variant: 'carousel' },
'List_NovoTipo': { Component: NovoCard, variant: 'list' },

// TypeScript avisa em compile-time se faltar alguma combinação
```

### Convenções de commit

```
feat:     nova funcionalidade
fix:      correção de bug
style:    ajustes visuais sem lógica
refactor: refatoração sem mudança de comportamento
test:     adição ou correção de testes
docs:     atualização de documentação
chore:    tarefas de manutenção
```

---

## Evolução Planejada

A arquitetura foi projetada para crescer sem reescrita:

- **Novas combinações:** adicionar domain/layout → 1 card + 3 entradas no registry
- **Novas páginas:** `GET /pages/{slug}` → DynamicScreen (HomeScreen já é genérica)
- **Temas:** ThemeProvider já estruturado para suportar light mode
- **IA:** AIService é agnóstico de provider — trocar Gemini por outro modelo sem alterar UI
