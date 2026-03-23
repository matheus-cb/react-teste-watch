# Guia Prático: Claude Code + Agent Teams no Watch Brasil

---

## 1. Pré-requisitos

```bash
# Verificar versão do Claude Code (mínimo v2.1.32 para Agent Teams)
claude --version

# Atualizar se necessário
npm update -g @anthropic-ai/claude-code
```

---

## 2. Setup no diretório do projeto

```bash
# Navegar para o diretório do projeto
cd /caminho/para/watch-brasil

# Criar estrutura de pastas do Claude Code
mkdir -p .claude/agents .claude/commands .claude/tasks

# Copiar o CLAUDE.md para a raiz do projeto
# (o Claude Code lê automaticamente na inicialização)
cp CLAUDE.md ./CLAUDE.md

# Habilitar Agent Teams
echo 'export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1' >> ~/.zshrc
source ~/.zshrc

# Ou via settings.json do Claude Code
mkdir -p ~/.claude
cat > ~/.claude/settings.json << 'EOF'
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
EOF
```

---

## 3. Verificar se Agent Teams está ativo

```bash
claude
# No prompt do Claude Code:
/status
# Deve mostrar: "Agent Teams: enabled"
```

---

## 4. Subagents vs Agent Teams — decisão rápida

| Situação | Use |
|---|---|
| Uma tarefa focada, resultado único | **Subagent** |
| Múltiplas tarefas independentes sem comunicação entre si | **Subagents paralelos** |
| Tarefas que precisam trocar descobertas entre si | **Agent Teams** |
| Tarefa simples (<5 arquivos) | **Sessão única** |

---

## 5. Regra de ouro antes de qualquer prompt

**Nunca spawnar agents em paralelo quando houver dependência entre eles.**

Dependências obrigatórias neste projeto:

```
src/sdui/types.ts          ← deve existir antes de qualquer outro arquivo
       ↓
src/sdui/registry.ts       ← depende dos tipos e dos cards importados
       ↓
src/screens/HomeScreen.tsx ← chama o registry e monta os containers
```

O `registry.ts` é o arquivo mais crítico. Deve ser implementado em sessão única, nunca por agent paralelo, pois é o único ponto onde layout × domain são combinados.

---

## 6. Comandos por fase do projeto

### Fase 1 — Inicialização (sessão única)

```
Inicialize o projeto Watch Brasil seguindo EXATAMENTE a estrutura de pastas 
definida no CLAUDE.md.

Tarefas em ordem (não pular nenhuma):
1. npx create-expo-app watch-brasil --template expo-template-blank-typescript
2. Instalar dependências:
   @tanstack/react-query
   axios
   @react-navigation/native
   @react-navigation/bottom-tabs
   nativewind
   react-native-fast-image
   react-native-skeleton-placeholder
3. Criar a estrutura de pastas src/ conforme o CLAUDE.md
4. Criar src/sdui/types.ts com APENAS tipos e interfaces — sem lógica:
   ShelfLayout, ItemDomain, RegistryKey, CardVariant, CardProps, 
   ResolvedComponent, SportPage, Shelf, ShelfItem
5. Criar navigation/TabNavigator.tsx com três abas:
   - "Football" → HomeScreen com initialParams: { page: 1 }
   - "NBA"      → HomeScreen com initialParams: { page: 2 }
   - "F1"       → HomeScreen com initialParams: { page: 3 }
6. Criar src/screens/HomeScreen.tsx como placeholder que apenas loga 
   route.params.page no console — sem API, sem componentes ainda

NÃO implementar nenhuma UI. Apenas setup, tipos e navegação.
Verificar que o projeto compila sem erros antes de encerrar a fase.
```

---

### Fase 2 — Base paralela (Agent Team: 2 agents)

```
Use agent teams para implementar em paralelo.
REQUISITO: src/sdui/types.ts deve existir e estar completo antes desta fase.

@design-system-agent — escopo: src/design-system/
Responsabilidades:
- Tokens em src/design-system/tokens/index.ts (colors, spacing, typography, radius 
  conforme valores exatos no CLAUDE.md)
- ThemeProvider com dark mode como padrão em src/design-system/theme/
- Atoms: Text, Image, Badge, Skeleton, Pressable
  → Image DEVE aceitar image_url: string | null | undefined
    e renderizar placeholder quando o valor for falsy
- Importar tipos de src/sdui/types.ts se necessário
- Nunca criar nenhum arquivo fora de src/design-system/

@data-agent — escopo: src/api/, src/hooks/, src/sdui/parser.ts
Responsabilidades:
- Parser defensivo em src/sdui/parser.ts:
  · JSON válido completo → Shelf[] tipado e ordenado por position
  · Campo position ausente → shelf descartada ou position = Infinity
  · image_url null/ausente → campo como string vazia (nunca null propaga)
  · domain desconhecido → item preservado (registry trata o fallback)
  · layout desconhecido → shelf marcada para filtragem
  · items: [] → shelf criada normalmente (EmptyShelf é responsabilidade do container)
  · Array vazio [] → retorna [] sem erro
  · Erro HTTP → não invocar parser (React Query captura)
- Axios client em src/api/shelves.ts com timeout 15s e interceptor de erro
- Hook useShelves(page: SportPage) em src/hooks/useShelves.ts:
  · queryKey: ['shelves', page] — cache separado por aba
  · retry: 3
  · staleTime: 5 * 60 * 1000
- Nunca criar nenhum componente visual

Coordenação: ambos importam tipos de src/sdui/types.ts — nunca redefinir localmente.
Reportar ao lead quando concluírem.
```

---

### Fase 3 — Registry (sessão única)

**Deve ser feita em sessão única. Nunca delegar a agent paralelo.**

```
Implemente o Component Registry em src/sdui/registry.ts.

Requisitos obrigatórios:
- type RegistryKey = `${ShelfLayout}_${ItemDomain}`
  O TypeScript deve gerar as 12 combinações automaticamente.
  Se qualquer combinação estiver faltando, deve haver erro em compile-time.

- Objeto registry tipado como Record<RegistryKey, () => ResolvedComponent>
  cobrindo TODAS as 12 entradas obrigatórias:
  Banner_Content, Banner_Collection, Banner_Team, Banner_News
  Carousel_Content, Carousel_Collection, Carousel_Team, Carousel_News
  List_Content, List_Collection, List_Team, List_News

- Função: resolveComponent(layout: ShelfLayout, domain: ItemDomain): ResolvedComponent
  · Para domain desconhecido: retorna { Component: GenericCard, variant }
  · Para layout desconhecido: retorna null (HomeScreen filtra antes de renderizar)

- Importar os cards de src/components/molecules/ — apenas referências, sem instanciar
- Importar CardProps, ResolvedComponent de src/sdui/types.ts

NÃO implementar os cards — apenas importar e registrar as referências.
Verificar que npx tsc --noEmit passa sem erros antes de encerrar.
```

---

### Fase 4 — Componentes paralelos (Agent Team: 2 agents)

**REQUISITO: Fase 3 concluída e registry.ts estável.**

```
Use agent teams para implementar em paralelo.

@cards-agent — escopo: src/components/molecules/
Implementar todos os cards com as 3 variants obrigatórias.

Interface obrigatória (importar de src/sdui/types.ts, nunca redefinir):
  CardProps { item: ShelfItem; variant: CardVariant }

Cards a implementar:
- ContentCard  (banner | carousel | list)  — PRIORIDADE ALTA (dados reais no banner)
- CollectionCard (banner | carousel | list) — PRIORIDADE ALTA (dados reais carousel e list)
- TeamCard     (banner | carousel | list)  — PRIORIDADE ALTA (dados reais na list)
- NewsCard     (banner | carousel | list)  — Preparado como fallback (sem dados reais)
- GenericCard  (qualquer variant)          — Fallback do registry

Regras obrigatórias:
· Importar apenas atoms de src/design-system/components/atoms/
· Nunca importar containers, registry ou outros cards
· Fallback visual para image_url ausente em CADA variant — obrigatório
· Nenhum valor visual hardcoded — todo estilo via tokens

---

@containers-agent — escopo: src/components/organisms/

REGRA FUNDAMENTAL: os containers NÃO sabem quem são os cards.
O card já vem resolvido via prop renderItem — o container apenas chama renderItem(item).

Interface obrigatória de TODOS os containers:
  ShelfContainerProps {
    shelf: Shelf                                     // title, subtitle, items
    renderItem: (item: ShelfItem) => React.ReactNode // card já resolvido pela HomeScreen
  }

Containers a implementar:
- BannerShelf:   ScrollView com pagingEnabled, auto-scroll a cada 4s, dots de paginação
                 renderItem chamado para cada item com shelf.items.map(renderItem)
- CarouselShelf: FlatList horizontal, peek do próximo item via paddingRight no container
                 renderItem passado como prop do FlatList
- ListShelf:     FlatList vertical com getItemLayout para performance
                 renderItem passado como prop do FlatList
- EmptyShelf:    placeholder visual para quando shelf.items for [] 
                 não sumir silenciosamente — mostrar mensagem "Coming Soon"

Regras obrigatórias:
· Nunca importar cards (ContentCard, TeamCard, etc)
· Nunca importar registry
· Importar apenas atoms de src/design-system/components/atoms/
· A prop renderItem é o único ponto de entrada para o card

---

Ao final desta fase, sessão única deve:
1. Implementar HomeScreen.tsx completa:
   - Receber page via route.params
   - Chamar useShelves(page)
   - Filtrar shelves com layout desconhecido
   - Para cada shelf: chamar registry.resolveComponent(shelf.layout, item.domain)
   - Montar renderItem com o Component e variant resolvidos
   - Passar shelf + renderItem para o container correto
   - Tratar estados: loading (Skeleton), erro (ErrorState + retry), vazio
2. Verificar que o app renderiza as 3 abas com dados reais da API
```

---

### Fase 5 — IA + Testes (Agent Team: 2 agents + sessão principal)

```
Use agent teams para implementar em paralelo:

@ai-agent — escopo: src/components/ai/, src/services/gemini.ts
- GeminiService em src/services/gemini.ts:
  · POST para Gemini Flash API com title + subtitle do item
  · Retorna resumo como string
  · Cache interno: Map<item.id, string> — evita chamadas repetidas
  · API key lida de variável de ambiente (nunca hardcoded)
- NewsSummarySheet:
  · Bottom sheet acionado ao tocar num item
  · Exibe Skeleton durante carregamento
  · Exibe resumo quando pronto (lê do cache se disponível)
- AssistantChat:
  · Modal de chat com input de texto
  · Contexto: títulos e subtítulos das shelves atuais injetados no prompt
  · Histórico em estado local (useState) — não persiste entre sessões
- AwdioLaunchButton:
  · Abre URL Awdio via Linking.openURL
  · Fallback: Linking.openURL para Play Store / App Store se app não instalado
- Recebe item: ShelfItem via props — nunca acessa API de shelves diretamente

---

@testing-agent — escopo: src/**/*.test.ts, src/**/*.test.tsx

SOMENTE LEITURA no código fonte. Apenas cria arquivos de teste.

Camada 1 — Parser (8 casos em src/sdui/parser.test.ts):
1. JSON válido completo → Shelf[] ordenado por position
2. Campo position ausente → shelf descartada ou ordenada por último
3. image_url null/ausente → ShelfItem criado sem null propagando
4. domain desconhecido → item preservado com domain original
5. layout desconhecido → shelf marcada/filtrada
6. items: [] → Shelf criada normalmente
7. Array vazio [] → retorna [] sem erro
8. Erro HTTP → parser não é chamado (verificar que não é invocado)

Camada 2 — Registry (6 grupos em src/sdui/registry.test.ts):
Grupo 1: As 12 combinações válidas retornam componente correto com variant correta
Grupo 2: Domain desconhecido em layout Banner → { Component: GenericCard, variant: 'banner' }
Grupo 3: Domain desconhecido em layout Carousel → { Component: GenericCard, variant: 'carousel' }
Grupo 4: Domain desconhecido em layout List → { Component: GenericCard, variant: 'list' }
Grupo 5: Layout desconhecido → null (independente do domain)
Grupo 6: Variant transmitida corretamente para cada layout (banner→'banner', etc)

Camada 3 — Cards (src/components/molecules/*.test.tsx):
Para ContentCard, CollectionCard, TeamCard, NewsCard, GenericCard:
· variant='banner': renderiza estrutura full-width com título visível
· variant='carousel': renderiza card com dimensões de carrossel
· variant='list': renderiza layout horizontal com imagem à esquerda
· image_url ausente em qualquer variant: placeholder renderizado sem crash
· title ausente: string vazia renderizada sem crash
· subtitle ausente: linha omitida sem colapso de layout

Camada 4 — Estados de UI (src/screens/HomeScreen.test.tsx):
Mockar useShelves via jest.mock('../hooks/useShelves')
1. isLoading: true → SkeletonShelf renderizado, nenhum container montado
2. data: shelves[] → containers corretos renderizados na ordem de position
3. data: com uma shelf items:[] → EmptyShelf naquela posição, demais ok
4. isError: true → ErrorState visível, botão retry presente e funcional
5. isError após retries → mesmo comportamento, sem loop
6. data: [] → EmptyState de tela inteira, distinto do loading

---

Sessão principal (após agents concluírem):
- Ajuste visual fino com referências do Figma
- Verificar tokens em todos os componentes (nenhum valor hardcoded)
- README com: instruções de setup, QR Code do Expo Go, link do APK
- npx expo build ou EAS Build para APK Android
- npx jest --coverage para relatório final de cobertura
```

---

## 7. Subagents — exemplos de uso pontual

Para tarefas focadas sem necessidade de coordenação entre agents:

```bash
# Auditoria de cobertura do registry
"Spawna um subagent para analisar src/sdui/registry.ts e verificar se todas as 
12 combinações estão cobertas. Relatório deve incluir: quais entradas existem, 
quais estão faltando, se o TypeScript reclamaria em compile-time de alguma ausente."

# Revisão de conformidade de um card
"Spawna um subagent para revisar src/components/molecules/ContentCard.tsx.
Verificar: props seguem CardProps de src/sdui/types.ts, nenhum valor hardcoded, 
fallback para image_url ausente nas 3 variants, nenhum import de containers ou registry."

# Auditoria do fluxo HomeScreen → registry → container
"Spawna um subagent para rastrear o fluxo em HomeScreen.tsx:
1. Confirmar que registry.resolveComponent é chamado pela HomeScreen (não pelos containers)
2. Confirmar que renderItem é passado como prop para os containers
3. Confirmar que os containers não importam cards diretamente
Reportar qualquer violação do fluxo definido no CLAUDE.md."

# Investigação de bug com múltiplos subagents
"Spawna 3 subagents para investigar por que uma shelf aparece vazia:
- Subagent 1: investiga o parser — os dados chegam corretamente do JSON?
- Subagent 2: investiga o registry — a combinação layout×domain está registrada?
- Subagent 3: investiga o container — renderItem está sendo chamado corretamente?
Cada subagent deve refutar a teoria dos outros. Lead consolida o diagnóstico."
```

---

## 8. CLAUDE.md — como o contexto é carregado

O Claude Code lê o `CLAUDE.md` da raiz automaticamente ao iniciar. Todos os agents de um team também carregam este arquivo. Isso garante:

- **Tipos centrais** (`CardProps`, `RegistryKey`, `SportPage`) disponíveis para todos
- **Regras de escopo** de cada agent respeitadas sem precisar repetir no prompt
- **Fluxo de dados** claro para todos (HomeScreen chama registry, containers recebem renderItem)
- **Tokens de design** conhecidos por todos sem consultar outros arquivos

Para instruções específicas além do CLAUDE.md, use o prompt de spawn:

```bash
# Exemplo: agent com foco em caso específico
"Spawn um @cards-agent focado em CollectionCard variant=list.
Os dados reais são Player Profiles (Haaland, Vinicius Jr).
Garantir que subtítulo completo seja visível sem truncamento."

# Exemplo: agent para investigação pontual
"Spawn um @testing-agent para verificar apenas a Camada 2 (registry).
Priorizar os 3 grupos de fallback (domain desconhecido nas 3 variants)."
```

---

## 9. Checklist antes de iniciar cada fase

**Fase 1 (Setup):**
- [ ] `claude --version` ≥ 2.1.32
- [ ] `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` configurado
- [ ] `CLAUDE.md` na raiz do projeto

**Antes da Fase 2 (Base paralela):**
- [ ] `src/sdui/types.ts` existe com todos os tipos centrais (incluindo `CardProps`)
- [ ] Projeto Expo compila sem erros (`npx expo start` roda)
- [ ] `TabNavigator.tsx` configurado com as 3 abas

**Antes da Fase 3 (Registry):**
- [ ] `@design-system-agent` concluiu — atoms disponíveis em `src/design-system/components/atoms/`
- [ ] `@data-agent` concluiu — `src/sdui/parser.ts` e `src/api/shelves.ts` funcionais
- [ ] `useShelves(page)` retornando dados reais da API no console

**Antes da Fase 4 (Componentes paralelos):**
- [ ] `src/sdui/registry.ts` existe e compila sem erros TypeScript
- [ ] `npx tsc --noEmit` passa sem reclamações sobre o registry

**Antes da Fase 5 (IA + Testes):**
- [ ] App renderiza as 3 abas com shelves reais da API
- [ ] Todos os 12 componentes resolvidos pelo registry estão renderizando
- [ ] HomeScreen chama registry (não os containers) e passa renderItem para os containers

---

## 10. Custo e tokens — estimativa

| Modo | Tokens | Velocidade | Quando usar |
|---|---|---|---|
| Sessão única | 1x | Referência | Setup, registry, integração final |
| 2 agents paralelos | ~2–2.5x | ~40% mais rápido | Fases 2 e 4 |
| 3 agents paralelos | ~3–3.5x | ~55% mais rápido | Fase 5 |

**Recomendação:** sessão única nas Fases 1 e 3 (setup e registry) onde consistência é crítica. Agent Teams nas Fases 2, 4 e 5 onde os escopos são genuinamente isolados. O registry nunca deve ser tocado por agent paralelo.
