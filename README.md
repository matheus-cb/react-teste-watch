# Watch Brasil — SDUI Mobile Frontend

![React Native](https://img.shields.io/badge/React_Native-Expo_SDK_55-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![Architecture](https://img.shields.io/badge/Architecture-SDUI-orange)

> Plataforma de streaming esportivo com arquitetura **Server-Driven UI** em React Native + Expo.

**Candidato:** Matheus Caitano Batista  
**Stack principal:** React Native 0.83 · Expo SDK 55 · TypeScript (strict) · TanStack Query · Axios · React Navigation · expo-image · Oswald · Gemini Flash · EAS Build

---

## Resumo da entrega

Este projeto implementa uma homepage esportiva dirigida por servidor. O backend define a estrutura da interface via `GET /shelves?page={n}` e o frontend apenas interpreta o payload, aplica validação defensiva e monta a UI dinamicamente.

A entrega cobre:

- homepage genérica para **Futebol**, **NBA** e **Fórmula 1**
- **12 combinações obrigatórias** de `layout × domain` no Component Registry
- estados de **loading**, **error**, **empty** e **refresh**
- **mock page** para inspeção visual das combinações quando `EXPO_PUBLIC_USE_MOCK=true`
- base de Design System com tokens centralizados
- testes automatizados para parser, registry, tokens e atoms

---

## Como avaliar rapidamente

### Opção 1 — instalar o APK

| Plataforma | Versão | Perfil | Link |
|---|---|---|---|
| Android | 1.0.0 | Produção (dados reais) | [Download APK](https://expo.dev/accounts/matheuscb/projects/watch-brasil/builds/1b3ff284-0ee1-44bf-8894-20d84e7e19c7) |
| Android | 1.0.0 | Desenvolvimento (mock) | [Download APK](https://expo.dev/accounts/matheuscb/projects/watch-brasil/builds/859f453a-d8e0-4740-aeb3-57bddfacf3dc) |

**Produção:** conecta na API real para Futebol, NBA e F1.  
**Mock:** habilita a aba **Mock** com a página `4`, usada para visualizar todas as combinações do registry.

### Opção 2 — rodar localmente

```bash
npm install
npx expo start
```

---

## Setup de desenvolvimento

### Pré-requisitos

| Ferramenta | Versão mínima | Observação |
|---|---|---|
| Node.js | 18+ | recomendado para Expo SDK 55 |
| npm | 9+ | gerenciador usado no projeto |
| Expo Go | versão atual | para rodar no dispositivo |
| Android Studio / emulador | opcional | necessário para `expo run:android` |
| EAS CLI | opcional | necessário para build remota |

### Variáveis de ambiente

A IA é opcional para a avaliação principal do projeto.

Crie um arquivo `.env` na raiz apenas se quiser habilitar recursos de IA ou controlar o mock por ambiente:

```bash
EXPO_PUBLIC_GEMINI_API_KEY=
EXPO_PUBLIC_USE_MOCK=false
```

> `EXPO_PUBLIC_` expõe a variável no bundle do cliente. Em um cenário produtivo, a chamada ao modelo deveria passar por backend intermediário.

### Execução local

```bash
# Expo Go
npx expo start

# Android local
npx expo run:android
```

### Build com EAS

```bash
# APK interno com API real
npx eas build --platform android --profile preview

# APK interno com mock habilitado
npx eas build --platform android --profile mock

# App Bundle de produção
npx eas build --platform android --profile production
```

---

## Arquitetura

### Fluxo SDUI

```text
HomeScreen
  → useShelves(page)
  → fetchShelves(page)
  → parseShelves(data)
  → resolveComponent(layout, domain)
  → Container(shelf, renderItem)
```

### Component Registry — 12 combinações obrigatórias

| Layout | Content | Collection | Team | News |
|---|---|---|---|---|
| Banner | ContentCard | CollectionCard | TeamCard | NewsCard |
| Carousel | ContentCard | CollectionCard | TeamCard | NewsCard |
| List | ContentCard | CollectionCard | TeamCard | NewsCard |

### Regras de separação

- **Containers** não decidem qual card usar.
- **Cards** não conhecem container nem registry.
- **Registry** é chamado exclusivamente pela `HomeScreen`.

### Navegação real do app

A navegação final é híbrida:

- a experiência visível é de **drawer customizado** com os esportes principais
- internamente, a troca de páginas é feita por um **Bottom Tab Navigator oculto**
- a aba **Mock** só aparece quando `EXPO_PUBLIC_USE_MOCK=true`

Essa abordagem mantém navegação simples para o usuário e cache separado por `page` para cada rota.

---

## Resiliência e parsing

| Situação | Comportamento atual |
|---|---|
| `layout` desconhecido | shelf descartada pelo parser |
| `domain` desconhecido | parser normaliza para `Content` |
| `image_url` ausente | card recebe string vazia e o atom de imagem pode exibir placeholder |
| `items: []` | shelf ainda é criada; a UI pode renderizar `EmptyShelf` |
| payload inválido | parser retorna `[]` com fallback defensivo |
| erro HTTP | Axios rejeita a promise e o React Query aciona o estado de erro |

---

## Estrutura do projeto

```text
watch-brasil/
├── src/
│   ├── __tests__/
│   ├── api/
│   ├── components/
│   │   ├── ai/
│   │   ├── molecules/
│   │   └── organisms/
│   ├── config/
│   ├── design-system/
│   │   ├── components/
│   │   ├── theme/
│   │   └── tokens/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── sdui/
│   └── templates/
├── docs/
│   ├── guia-agent-teams-watch-brasil.md
│   ├── proposta-sdui-watch-brasil-v3.docx
│   └── proposta-tecnica.md
├── .claude/
│   └── agents/
├── CLAUDE.md
└── README.md
```

---

## Design System

Tokens centralizados em `src/design-system/tokens/index.ts`:

| Grupo | Valores |
|---|---|
| `colors.brand` | `primary #0049C8` · `accent #C5023C` |
| `colors.neutral` | `bg #000000` · `surface #0C0C0C` |
| `colors.text` | `primary #FAFAFA` · `secondary #8B949E` |
| `spacing` | `xs=4` · `sm=8` · `md=16` · `lg=24` · `xl=32` |
| `radius` | `sm=2` · `md=4` · `lg=8` |
| `typography` | Oswald Light, Regular, Medium e Bold |
| `layout` | `screenPadding=24` |
| `button` | `paddingVertical=6` · `paddingHorizontal=32` · `height=46` |

Atoms mencionados no projeto:

- `Text`
- `Image`
- `Badge`
- `Icon`
- `Skeleton`
- `Pressable`
- `MoreButton`
- `Toast`

---

## Mock e desenvolvimento visual

O projeto possui uma página de mock para desenvolvimento do registry.

Regras atuais:

- o hook `useShelves(page)` devolve `MOCK_PAGE_4` apenas quando `ENV.useMock === true` e `page === 4`
- isso expõe a rota **MockAll** no `TabNavigator`
- o drawer passa a mostrar a opção **Mock** na navegação

Esse fluxo existe para inspeção visual rápida das combinações de componentes sem depender da API real.

---

## IA

### Entregue no repositório

- `AwdioModal`
- `CuriositySheet`
- infraestrutura de variável de ambiente para Gemini

### Estado atual

A integração principal de curiosidades está preparada, mas parte da ativação no fluxo da `HomeScreen` está comentada até haver cota disponível novamente.

### Observação

A avaliação principal do teste não depende da IA estar ativa.

---

## Testes

```bash
npm test
npm run test:watch
npm run test:coverage
npm run test:ci
```

Cobertura esperada da suíte atual:

- parser defensivo
- registry
- tokens do Design System
- atoms principais

---

## Documentação complementar

| Arquivo | Finalidade |
|---|---|
| `README.md` | visão geral, setup e avaliação rápida |
| `CLAUDE.md` | regras arquiteturais e guardrails para desenvolvimento assistido |
| `docs/proposta-tecnica.md` | proposta técnica em formato auditável no repositório |
| `docs/guia-agent-teams-watch-brasil.md` | uso prático de Claude Code / Agent Teams neste projeto |
| `docs/proposta-sdui-watch-brasil-v3.docx` | versão originalmente entregue da proposta |

---

## Limitações e trade-offs

- o parser atual **normaliza** domínio desconhecido para `Content`, portanto o fallback de `GenericCard` no registry não participa do fluxo parseado padrão
- a experiência visual usa drawer customizado, mas o roteamento interno ainda depende de tabs ocultas
- a IA não é requisito para o fluxo principal e pode permanecer desativada sem comprometer a avaliação do teste
- a documentação foi ajustada para refletir o estado real do repositório, sem prometer arquivos canônicos que não estão versionados

---

## Próximos passos naturais

- publicar `.env.example` caso queira padronizar onboarding
- adicionar uma proposta final em PDF ou DOCX consolidada a partir de `docs/proposta-tecnica.md`
- decidir entre manter a normalização de domain no parser ou deixar o fallback para o registry
- expandir a suíte de testes para containers e integração de tela