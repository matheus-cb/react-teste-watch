# WATCH BRASIL — SDUI Mobile Frontend
> Proposta de Solução Técnica | React Native + Expo | Teste Técnico Frontend Developer

---

## VISÃO GERAL DO PROJETO

Plataforma de streaming esportivo com arquitetura **SDUI (Server-Driven UI)** em React Native. O backend define completamente a estrutura da interface via endpoint `GET /shelves?page={n}`. O frontend é um renderizador dinâmico que interpreta a resposta e compõe a homepage sem necessidade de deploy para mudanças de layout.

**Candidato:** Matheus Maia  
**Stack:** React Native + Expo · TypeScript · React Query · Axios · React Navigation · NativeWind · expo-image · expo-linear-gradient · expo-font + @expo-google-fonts/oswald · @expo/vector-icons (Ionicons) · expo-splash-screen · @google/genai

---

## FONTE DA VERDADE

Os documentos abaixo são a única fonte da verdade. Nenhuma decisão pode contradizê-los:

- `docs/api-spec.yaml` — Swagger/OpenAPI da API de shelves
- `docs/sdui-architecture.md` — Arquitetura SDUI, Component Registry, fluxo
- `docs/proposta-tecnica.md` — Proposta técnica completa
- `docs/figma-reference.md` — Referências visuais do Figma

> ⚠️ NÃO inventar estruturas fora do que foi definido. Toda decisão deve ser consistente com a arquitetura proposta.

---

## PRINCÍPIO FUNDAMENTAL

Este projeto **NÃO é um MVP visual descartável.** É uma **base real de produto.**

- ✅ Design System é obrigatório desde o primeiro componente
- ✅ Nenhum componente fora do Design System
- ✅ Nenhum valor visual hardcoded (ex: `margin: 13`)
- ✅ Todos os valores vêm de tokens centralizados

---

## ESTRUTURA DE PASTAS

```
src/
├── design-system/
│   ├── tokens/           # colors, spacing, typography, radius, layout, button
│   └── components/
│       └── atoms/        # Text, Image, Badge, Icon, Skeleton, Pressable, MoreButton
├── components/
│   ├── molecules/        # Cards: ContentCard, TeamCard, NewsCard, CollectionCard, GenericCard
│   └── organisms/        # Shelves: BannerShelf, CarouselShelf, ListShelf, EmptyShelf, AppBar, SportDrawer
├── sdui/
│   ├── types.ts          # Shelf, ShelfItem, ShelfLayout, ItemDomain, CardProps (tipos centrais)
│   ├── registry.ts       # Component Registry (Factory) — layout × domain → componente + variant
│   ├── parser.ts         # JSON → TypeScript tipado com validação defensiva
│   └── mockData.ts       # Mock data para as 12 combinações (ativado via ENV.useMock)
├── config/
│   └── env.ts            # Variáveis de ambiente (geminiApiKey, useMock)
├── api/
│   └── shelves.ts        # Axios client + endpoints
├── services/
│   └── ai/
│       └── GeminiAdapter.ts  # Adapter para Gemini Flash API (desabilitado — cota esgotada)
├── hooks/
│   └── useShelves.ts     # React Query hook — recebe page: SportPage como parâmetro
├── navigation/
│   ├── TabNavigator.tsx  # Tab navigator (Football | NBA | F1 | MockAll)
│   └── DrawerNavigator.tsx # Custom drawer navigator (não usa @react-navigation/drawer)
├── screens/
│   └── HomeScreen.tsx    # Page genérica — recebe page via route params, chama registry
└── templates/
    └── HomeTemplate.tsx  # ScrollView principal com RefreshControl
```

---

## ARQUITETURA SDUI — REGRAS IMUTÁVEIS

### Component Registry — quem chama quem

Esta é a regra mais importante do projeto. A separação de responsabilidades é absoluta:

```
Containers → NÃO conhecem domain. NÃO importam registry. NÃO importam cards.
Cards      → NÃO conhecem layout. NÃO importam containers. NÃO importam registry.
Registry   → Chamado EXCLUSIVAMENTE pela HomeScreen. Ninguém mais.
```

**O fluxo obrigatório é:**

```
HomeScreen
  → para cada shelf, chama registry.resolveComponent(shelf.layout, item.domain)
  → recebe { Component, variant }
  → monta renderItem = (item) => <Component item={item} variant={variant} />
  → passa shelf + renderItem para o container correto
  → container renderiza sem saber quem é o card
```

**Assinatura dos containers (obrigatória):**

```typescript
interface ShelfContainerProps {
  shelf: Shelf                                    // título, subtítulo, items
  renderItem: (item: ShelfItem) => React.ReactNode // card já resolvido pelo registry
}
```

O container usa `shelf.items.map(renderItem)` ou passa `renderItem` para sua FlatList. Nunca decide qual card usar.

---

### Tipos centrais

```typescript
// Enums da API
type ShelfLayout = 'Banner' | 'Carousel' | 'List'
type ItemDomain  = 'News' | 'Content' | 'Collection' | 'Team'

// Chave do registry — 12 combinações geradas automaticamente pelo TypeScript
type RegistryKey = `${ShelfLayout}_${ItemDomain}`

// Variant que o card recebe para adaptar seu visual
type CardVariant = 'banner' | 'carousel' | 'list'

// Contrato central — compartilhado por todos os cards e pelo registry
interface CardProps {
  item: ShelfItem
  variant: CardVariant
  onLongPress?: () => void  // usado para IA (CuriositySheet)
}

// Retorno do registry — null indica layout desconhecido (shelf será filtrada)
type ResolvedComponent = {
  Component: React.ComponentType<CardProps>
  variant: CardVariant
} | null

// Navegação por esporte
type SportPage = 1 | 2 | 3 | 4  // 1=Futebol, 2=NBA, 3=F1, 4=Mock (dev only)
```

> ⚠️ `CardProps` é o contrato que une registry, cards e containers. Todo card deve implementar exatamente essa interface. Nunca adicionar props extras sem atualizar este arquivo.

---

### 12 Combinações obrigatórias no Registry

| Layout   | Domain     | Card           | Variant  | Status nos dados reais     |
|----------|------------|----------------|----------|---------------------------|
| Banner   | Content    | ContentCard    | banner   | ✅ Futebol, NBA, F1        |
| Banner   | Collection | CollectionCard | banner   | Preparado — sem dados reais |
| Banner   | Team       | TeamCard       | banner   | Preparado — sem dados reais |
| Banner   | News       | NewsCard       | banner   | Preparado — sem dados reais |
| Carousel | Content    | ContentCard    | carousel | Preparado — sem dados reais |
| Carousel | Collection | CollectionCard | carousel | ✅ Futebol, NBA, F1        |
| Carousel | Team       | TeamCard       | carousel | Preparado — sem dados reais |
| Carousel | News       | NewsCard       | carousel | Preparado — sem dados reais |
| List     | Content    | ContentCard    | list     | Preparado — sem dados reais |
| List     | Collection | CollectionCard | list     | ✅ Futebol (Player Profiles) |
| List     | Team       | TeamCard       | list     | ✅ NBA (Rosters), F1 (Standings) |
| List     | News       | NewsCard       | list     | Preparado — sem dados reais |

---

### Resiliência (obrigatório)

| Situação                  | Camada responsável | Comportamento                                         |
|---------------------------|-------------------|-------------------------------------------------------|
| Layout desconhecido       | HomeScreen        | Shelf filtrada antes de chegar ao registry ou container |
| Domain desconhecido       | Registry          | Retorna `{ Component: GenericCard, variant }`         |
| `items: []`               | Container         | Renderiza `EmptyShelf` placeholder                    |
| `image_url` null/ausente  | Card              | Renderiza placeholder visual — nunca quebra o layout  |
| API indisponível          | HomeScreen        | Exibe ErrorState com botão de retry                   |

---

### Navegação por Esporte

O app tem três abas — Futebol (page 1), NBA (page 2) e F1 (page 3). A abordagem é uma única `HomeScreen` genérica que recebe `page` como parâmetro de rota via React Navigation. O `TabNavigator` configura cada aba apontando para `HomeScreen` com um `page` diferente.

```typescript
// navigation/TabNavigator.tsx
const Tab = createBottomTabNavigator()

export function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Football" component={HomeScreen} initialParams={{ page: 1 }} />
      <Tab.Screen name="NBA"      component={HomeScreen} initialParams={{ page: 2 }} />
      <Tab.Screen name="F1"       component={HomeScreen} initialParams={{ page: 3 }} />
    </Tab.Navigator>
  )
}
```

```typescript
// hooks/useShelves.ts
export function useShelves(page: SportPage) {
  return useQuery({
    queryKey: ['shelves', page],   // cache separado por aba
    queryFn: () => fetchShelves(page),
    retry: 3,
    staleTime: 5 * 60 * 1000,
  })
}
```

O React Query mantém cache separado por `queryKey: ['shelves', page]` — trocar de aba não dispara novo fetch se o cache ainda for válido.

---

## DESIGN SYSTEM — TOKENS

> Nota: os valores de tokens neste documento refletem o estado atual do código
> após alinhamento com o Figma (Teste Prático - Front-end Innovation Team).
> Os valores originais da proposta técnica foram atualizados intencionalmente
> durante o desenvolvimento visual.

### Cores
```typescript
colors.brand.primary    = '#0049C8'   // AppBar, botões, headings
colors.brand.accent     = '#C5023C'   // Badge LIVE NOW, CTAs
colors.neutral.bg       = '#000000'   // Fundo (dark mode)
colors.neutral.surface  = '#0C0C0C'   // Cards, surfaces
colors.text.primary     = '#FAFAFA'   // Títulos
colors.text.secondary   = '#8B949E'   // Subtítulos, metadata
```

### Espaçamento
```typescript
spacing.xs = 4   | spacing.sm = 8
spacing.md = 16  | spacing.lg = 24  | spacing.xl = 32
```

### Tipografia (Oswald)
```typescript
typography.heading.xl  = { fontFamily: 'Oswald-Light',   fontSize: 32, lineHeight: 40 }  // títulos de banner
typography.heading.lg  = { fontFamily: 'Oswald-Bold',    fontSize: 24, lineHeight: 28 }  // títulos de seção
typography.heading.md  = { fontFamily: 'Oswald-Medium',  fontSize: 18, lineHeight: 24 }  // AppBar, drawer
typography.body.md     = { fontFamily: 'Oswald-Regular', fontSize: 14, lineHeight: 20 }  // corpo de texto
typography.body.bold   = { fontFamily: 'Oswald-Bold',    fontSize: 16, lineHeight: 22 }  // títulos de card
typography.caption     = { fontFamily: 'Oswald-Regular', fontSize: 14, lineHeight: 16 }  // datas, labels
typography.label       = { fontFamily: 'Oswald-Medium',  fontSize: 14, lineHeight: 14 }  // badges, tags
```

### Border Radius
```typescript
radius.sm = 2  |  radius.md = 4  |  radius.lg = 8
```

### Layout
```typescript
layout.screenPadding = 24   // padding lateral padrão de toda a tela
```

### Botão (tokens semânticos)
```typescript
button.paddingVertical   = 6
button.paddingHorizontal = 32  // spacing.xl
button.height            = 46
```

---

## FUNCIONALIDADES DE IA — ESTADO ATUAL

Implementadas mas temporariamente desabilitadas (cota Gemini esgotada):
- **CuriositySheet**: bottom sheet com curiosidade gerada por IA ao fazer long press em cards. Comentada na HomeScreen.
- **AssistantChat**: não implementado (apenas planejado).

Para reativar: descomentar as linhas marcadas com `TODO: AI Feature` em `src/screens/HomeScreen.tsx`
e verificar se `src/services/ai/GeminiAdapter.ts` está funcional.

Ativo:
- **AwdioModal**: botão no drawer com redirecionamento para awdio.com.br

---

## MOCK DATA

- **Arquivo:** `src/sdui/mockData.ts`
- **Controle:** `src/config/env.ts` → `useMock: false` (padrão)

Para ativar: alterar `useMock` para `true` e acessar aba "Mock" no drawer.
Cobre todas as 12 combinações layout x domain + empty shelf.

**IMPORTANTE:** manter `useMock: false` antes de qualquer commit ou entrega.

---

## AGENT TEAMS — CONFIGURAÇÃO

### Quando usar Agent Teams neste projeto

Use Agent Teams quando as tarefas forem **independentes entre si** e envolverem **domínios isolados**:

- **Design System + Data Layer** em paralelo (Dia 1, após setup)
- **Cards (molecules) + Containers (organisms)** em paralelo após o registry estar estável (Dia 2)
- **IA + Testes** em paralelo (Dia 3)

Use **sessão única** quando:
- Inicializando o projeto (Expo setup, estrutura de pastas, TabNavigator)
- Construindo o `registry.ts` (ponto central — deve ter consistência total)
- Tarefas tiverem dependências diretas entre si

---

### Definição dos Agents

#### `@design-system-agent`
**Escopo:** `src/design-system/`  
**Responsabilidade:**
- Tokens de design (`colors`, `spacing`, `typography`, `radius`) em `src/design-system/tokens/index.ts`
- `ThemeProvider` + `useTheme` hook em `src/design-system/theme/`
- Atoms: `Text`, `Image` (com placeholder para `image_url` ausente), `Badge`, `Icon`, `Skeleton`, `Pressable`

**Regras:**
- Não toca em nenhum arquivo fora de `src/design-system/`
- Nunca importa de `src/components/`, `src/sdui/` ou `src/api/`
- Todo valor visual deve vir de um token — nunca hardcoded
- NativeWind classes devem mapear para tokens (ex: `bg-[#000000]` vira `bg-neutral-bg`)
- Verificar `src/sdui/types.ts` antes de criar o atom `Image` — a prop deve aceitar `image_url: string | null | undefined`

---

#### `@data-agent`
**Escopo:** `src/sdui/types.ts`, `src/sdui/parser.ts`, `src/api/`, `src/hooks/`  
**Responsabilidade:**
- Tipos e interfaces TypeScript em `src/sdui/types.ts` — incluindo `CardProps`, `ResolvedComponent`, `SportPage`
- Parser defensivo em `src/sdui/parser.ts` (8 cenários de resiliência documentados)
- Axios client com timeout 15s, interceptor de erro e retry em `src/api/shelves.ts`
- Hook `useShelves(page: SportPage)` com `retry: 3` e `staleTime: 5min` em `src/hooks/useShelves.ts`

**Regras:**
- Não toca em nenhum componente visual
- `src/sdui/types.ts` é o arquivo canônico de tipos — nenhum outro arquivo define tipos da API
- O parser trata todos os cenários: JSON malformado, campos null, layouts/domains desconhecidos, `items: []`
- Reportar ao lead quando `src/sdui/types.ts` estiver finalizado — `@registry-agent` depende dele

---

#### `@registry-agent`
**Escopo:** `src/sdui/registry.ts`  
**Responsabilidade:**
- Component Registry completo com as 12 combinações + fallbacks
- Tipo `RegistryKey` derivado dos enums via template literal
- Função `resolveComponent(layout: ShelfLayout, domain: ItemDomain): ResolvedComponent`

**Regras:**
- Deve ser implementado **após** `@data-agent` finalizar `src/sdui/types.ts`
- Importa tipos de `src/sdui/types.ts` — nunca redefine localmente
- Importa os componentes dos cards de `src/components/molecules/` — apenas importa, não instancia
- `GenericCard` como fallback para domain desconhecido — retorna `{ Component: GenericCard, variant }` (nunca null)
- `null` para layout desconhecido — a HomeScreen filtra antes de renderizar
- TypeScript deve reclamar em compile-time se qualquer uma das 12 `RegistryKey` estiver sem cobertura
- **NÃO é chamado pelos containers** — é chamado exclusivamente pela HomeScreen

---

#### `@cards-agent`
**Escopo:** `src/components/molecules/`  
**Responsabilidade:**
- `ContentCard`, `CollectionCard`, `TeamCard`, `NewsCard`, `GenericCard`
- Cada card suporta as 3 variants: `banner | carousel | list`
- Prioridade de implementação: variantes com dados reais primeiro (conforme tabela de 12 combinações)

**Regras:**
- Importa apenas atoms de `src/design-system/components/atoms/`
- **Nunca** importa containers, registry ou outros cards
- Interface obrigatória: `CardProps` importada de `src/sdui/types.ts` — nunca redefinida localmente
- Fallback visual para `image_url` ausente obrigatório em **todas** as variants
- Pode trabalhar em paralelo com `@containers-agent` após o registry estar estável

---

#### `@containers-agent`
**Escopo:** `src/components/organisms/`  
**Responsabilidade:**
- `BannerShelf`, `CarouselShelf`, `ListShelf`, `EmptyShelf`
- Estrutura de scroll e layout de cada tipo de shelf

**Interface obrigatória de todos os containers:**

```typescript
interface ShelfContainerProps {
  shelf: Shelf                                     // dados da shelf (title, subtitle, items)
  renderItem: (item: ShelfItem) => React.ReactNode // card já resolvido pela HomeScreen
}
```

**Regras:**
- **Nunca** importa cards — recebe o componente já resolvido via `renderItem` prop vinda da HomeScreen
- **Nunca** importa o registry — não decide qual card usar
- Usa `shelf.items.map(item => props.renderItem(item))` ou passa `renderItem` para `FlatList`
- Importa apenas atoms de `src/design-system/components/atoms/` para sua própria estrutura visual
- `BannerShelf`: `ScrollView` com `pagingEnabled`, auto-scroll a cada 4s, dots de paginação
- `CarouselShelf`: `FlatList` horizontal, peek do próximo item via `paddingRight` no container
- `ListShelf`: `FlatList` vertical com `getItemLayout` para performance
- `EmptyShelf`: placeholder visual para `items: []` — nunca omitir silenciosamente
- Pode trabalhar em paralelo com `@cards-agent`

---

#### `@ai-agent`
**Escopo:** `src/components/ai/`, `src/services/gemini.ts`  
**Responsabilidade:**
- `GeminiService` em `src/services/gemini.ts`: POST para Gemini Flash API com `title` + `subtitle` do item; retorna resumo em string; cache em Map keyed por `item.id`
- `NewsSummarySheet`: bottom sheet acionado ao tocar em um item; exibe `Skeleton` durante carregamento; exibe resumo quando pronto; reutiliza cache do `GeminiService`
- `AssistantChat`: modal de chat; input por texto; contexto das shelves (títulos + subtítulos dos itens visíveis) injetado no prompt a cada mensagem; histórico de conversa mantido em estado local
- `AwdioLaunchButton`: botão "Ouvir no Awdio"; abre app Awdio via `Linking.openURL` com URL scheme nativo; fallback para Play Store / App Store se o app não estiver instalado

**Regras:**
- Não importa registry, containers ou outros cards
- Recebe `item: ShelfItem` via props — nunca acessa a API de shelves diretamente
- Cache da IA fica em `useRef` local ou em Map dentro do serviço — nunca no estado global do React Query
- `GeminiService` é o único arquivo que conhece a API key e a URL do Gemini — os componentes chamam o serviço, não a API diretamente
- Pode trabalhar em paralelo com `@testing-agent` no Dia 3

---

#### `@testing-agent`
**Escopo:** `src/**/*.test.ts`, `src/**/*.test.tsx`  
**Responsabilidade:**
- Camada 1 — Parser: 8 casos documentados na proposta técnica
- Camada 2 — Registry: 6 grupos de teste cobrindo as 12 combinações + 2 cenários de fallback (domain desconhecido e layout desconhecido)
- Camada 3 — Cards: 5 cards × 3 variants + cenários de dados ausentes (`image_url`, `subtitle`, `title` null)
- Camada 4 — Estados de UI: 6 estados (loading, sucesso, sucesso com shelf vazia, erro de rede, erro após retries, array vazio)

**Regras:**
- **Somente leitura** no código fonte — apenas cria e escreve arquivos `.test.ts` e `.test.tsx`
- Usa Jest + `@testing-library/react-native`
- Para testes de registry: mockar imports dos cards para isolar o registry
- Para testes de UI: mockar `useShelves` via `jest.mock('../hooks/useShelves')` controlando os estados
- Reporta falhas ao lead com: arquivo, caso de teste, saída esperada vs. obtida
- Roda `npx jest --passWithNoTests` ao fim de cada fase para validar sem quebrar o CI

---

### Workflows recomendados por Dia

#### Dia 1 — Setup e Base (sessão única → agent team)

```
# Sessão única: inicializar projeto e estrutura
"Configure o projeto Watch Brasil seguindo EXATAMENTE a estrutura de pastas do CLAUDE.md.

Tarefas em ordem:
1. npx create-expo-app watch-brasil --template expo-template-blank-typescript
2. Instalar: @tanstack/react-query axios @react-navigation/native 
   @react-navigation/bottom-tabs nativewind react-native-fast-image 
   react-native-skeleton-placeholder
3. Criar estrutura de pastas src/ conforme CLAUDE.md
4. Criar src/sdui/types.ts com APENAS os tipos (sem lógica): ShelfLayout, ItemDomain,
   RegistryKey, CardVariant, CardProps, ResolvedComponent, SportPage, Shelf, ShelfItem
5. Criar navigation/TabNavigator.tsx com as 3 abas apontando para HomeScreen
   com initialParams: { page: 1 }, { page: 2 }, { page: 3 }
6. Criar HomeScreen.tsx como placeholder que loga route.params.page no console

Não implementar nenhum componente visual ainda."

# Agent Team: base paralela
"Usando agent teams, implemente em paralelo:
- @design-system-agent: tokens + ThemeProvider + atoms (Text, Image, Badge, Skeleton)
- @data-agent: parser defensivo + Axios client + useShelves(page: SportPage)
Ambos devem importar tipos de src/sdui/types.ts — nunca redefinir localmente."
```

#### Dia 2 — Registry + Componentes (sessão única → agent team)

```
# Sessão única: registry (depende dos tipos do Dia 1)
"Implemente src/sdui/registry.ts com as 12 combinações obrigatórias do CLAUDE.md.
RegistryKey = `${ShelfLayout}_${ItemDomain}` garante cobertura em compile-time.
Função: resolveComponent(layout, domain): ResolvedComponent
GenericCard para domain desconhecido. null para layout desconhecido."

# Agent Team: componentes paralelos
"Usando agent teams, implemente em paralelo:
- @cards-agent: ContentCard, CollectionCard, TeamCard, NewsCard, GenericCard
  com as 3 variants cada. Interface: CardProps de src/sdui/types.ts.
  Prioridade: variantes com 'Dados reais' na tabela de 12 combinações.
- @containers-agent: BannerShelf, CarouselShelf, ListShelf, EmptyShelf
  Interface: ShelfContainerProps com shelf + renderItem.
  Nunca importar cards ou registry.
Ao final da fase, sessão única conecta tudo na HomeScreen."
```

#### Dia 3 — IA + Testes + Ajustes (agent team + sessão principal)

```
"Usando agent teams, trabalhe em paralelo:
- @ai-agent: GeminiService + NewsSummarySheet + AssistantChat + AwdioLaunchButton
- @testing-agent: 4 camadas de testes conforme CLAUDE.md
  (parser 8 casos, registry 6 grupos, cards variants, 6 estados de UI)
Sessão principal: ajuste visual fino com Figma, README, build Expo Go QR + APK."
```

---

## FLUXO DE DADOS COMPLETO

```
TabNavigator (page=1 Futebol | page=2 NBA | page=3 F1)
  └── HomeScreen(page)
        └── useShelves(page)               ← React Query, cache por [shelves, page]
              └── GET /shelves?page={page}
                    └── parser.ts          ← JSON → Shelf[], ordenado por position
                          └── HomeScreen filtra shelves com layout desconhecido
                                └── para cada shelf:
                                      ├── resolveContainer(shelf.layout)
                                      │     → BannerShelf | CarouselShelf | ListShelf
                                      │
                                      └── renderItem = (item) =>
                                            registry.resolveComponent(shelf.layout, item.domain)
                                            → { Component, variant } | null (GenericCard se domain desconhecido)
                                            → <Component item={item} variant={variant} />
                                            
                                    Container recebe (shelf, renderItem)
                                    Container chama renderItem para cada item
                                    Container nunca conhece o card
```

---

## REGRAS GLOBAIS (valem para todos os agents)

1. **Nenhum valor mágico** — todo número visual vem de tokens de `src/design-system/tokens/`
2. **Nenhum estilo inline** fora do sistema NativeWind + tokens
3. **Nenhuma lógica de negócio nos componentes** — apenas renderização
4. **Resiliência é obrigatória** — nunca deixar o app quebrar por dado inesperado da API
5. **TypeScript strict** — sem `any`, sem `as unknown`, sem `@ts-ignore`
6. **`CardProps` é imutável** — nenhum card adiciona props sem atualizar `src/sdui/types.ts`
7. **O registry é chamado apenas pela HomeScreen** — nenhuma outra camada resolve combinações
8. **Código incremental** — app deve compilar e rodar ao final de cada fase

---

## DISTRIBUIÇÃO

### EAS Build (Expo Application Services)
- Arquivo de configuração: `eas.json`
- Perfil `preview`: gera APK com dados reais da API
- Perfil `mock`: gera APK com mock ativo (todas as 12 combinações)
- Perfil `production`: gera AAB para Play Store
- Dashboard de builds: https://expo.dev

### Comandos
```bash
# APK de produção (dados reais da API)
eas build --platform android --profile preview

# APK de desenvolvimento (mock ativo — todas as 12 combinações)
eas build --platform android --profile mock

# Bundle para Play Store
eas build --platform android --profile production
```

---

## COMUNICAÇÃO ENTRE AGENTS

Quando um agent precisar de algo de outro:
- Verificar se o artefato já existe em disco (`src/sdui/types.ts`, `src/sdui/registry.ts`, etc.)
- Se não existir, reportar ao lead o bloqueio **antes** de prosseguir ou inventar alternativas
- Nunca redefinir tipos localmente — sempre importar do arquivo canônico `src/sdui/types.ts`

Arquivos de coordenação:
- `.claude/tasks/current-phase.md` — fase atual e status de cada agent
- `.claude/tasks/blockers.md` — dependências bloqueantes entre agents
