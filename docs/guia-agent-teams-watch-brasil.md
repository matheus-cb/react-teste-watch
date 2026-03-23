# Guia Prático: Claude Code + Agent Teams no Watch Brasil

> Uso recomendado para desenvolvimento assistido sem desalinhar a documentação do repositório.

---

## Objetivo

Este guia existe para orientar sessões com Claude Code e coordenação entre agentes de trabalho em um projeto SDUI com dependências claras entre tipos, parser, registry, containers e tela principal.

O foco aqui é **uso prático**. As regras arquiteturais de negócio ficam em `CLAUDE.md`.

---

## Estado atual do repositório

Antes de qualquer sessão, assuma como verdade apenas o que está versionado:

- `README.md`
- `CLAUDE.md`
- `docs/proposta-tecnica.md`
- `docs/proposta-sdui-watch-brasil-v3.docx`
- `.claude/agents/qa-agent.md`

> Hoje o repositório publica apenas um agent versionado: `@qa-agent`.

---

## Quando usar sessão única

Use **sessão única** quando a tarefa tocar qualquer um destes pontos:

- `src/sdui/types.ts`
- `src/sdui/registry.ts`
- `src/screens/HomeScreen.tsx`
- mudanças simultâneas de navegação, parsing e renderização
- refactors arquiteturais

Esses pontos concentram dependências demais para paralelismo seguro.

---

## Quando usar agentes em paralelo

Paralelismo funciona bem quando os escopos são realmente isolados.

### Bons candidatos

- tokens e atoms visuais
- testes unitários
- documentação
- cards independentes, desde que o contrato já esteja estável

### Maus candidatos

- registry + parser ao mesmo tempo sem contrato fechado
- HomeScreen junto com revisão de tipos centrais
- navegação enquanto alguém altera o modelo de `page`

---

## Setup básico do Claude Code

```bash
# abrir o projeto
cd /caminho/para/react-teste-watch

# iniciar sessão padrão
claude

# opcional: sessão com menos confirmações
claude --dangerously-skip-permissions
```

### Habilitar Agent Teams localmente

```bash
mkdir -p ~/.claude
cat > ~/.claude/settings.json << 'EOF'
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
EOF
```

> Essa configuração é local da sua máquina. Não depende do repositório versionar vários agents.

---

## Estratégia recomendada por fase

### Fase 1 — entendimento do contexto

Objetivo:

- ler `README.md`
- ler `CLAUDE.md`
- ler `docs/proposta-tecnica.md`
- identificar se a tarefa mexe em setup, arquitetura, UI, dados ou documentação

Prompt sugerido:

```text
Leia README.md, CLAUDE.md e docs/proposta-tecnica.md. Resuma a arquitetura real do projeto, os pontos de acoplamento mais sensíveis e os arquivos que não podem ser alterados em paralelo para esta tarefa.
```

### Fase 2 — definição de escopo

Objetivo:

- reduzir a tarefa a arquivos concretos
- detectar dependências obrigatórias
- decidir sessão única ou paralela

Prompt sugerido:

```text
Com base no contexto do projeto, delimite esta tarefa em blocos independentes. Liste quais arquivos exigem edição em sessão única e quais podem ser trabalhados em paralelo sem risco de inconsistência.
```

### Fase 3 — implementação controlada

#### Caminho A: sessão única

Use quando a tarefa envolver `types`, `registry`, `HomeScreen` ou navegação.

Prompt sugerido:

```text
Implemente esta mudança respeitando a separação entre parser, registry, containers e cards. Não crie novos acoplamentos. Antes de editar, explique rapidamente quais contratos serão preservados.
```

#### Caminho B: paralelo seguro

Use quando os contratos já estiverem estáveis.

Divisão recomendada:

- agente 1: documentação
- agente 2: testes
- agente 3: componentes visuais isolados

Prompt sugerido para documentação:

```text
Revise apenas a documentação afetada por esta mudança. Atualize README.md, CLAUDE.md e docs relevantes sem prometer arquivos ou features que não existam no repositório.
```

Prompt sugerido para testes:

```text
Crie ou ajuste testes apenas para o comportamento alterado. Não mude implementação de produção, a menos que seja necessário para corrigir um contrato quebrado.
```

---

## Papéis práticos recomendados

Mesmo sem versionar todos como arquivos em `.claude/agents/`, estes papéis funcionam bem na operação:

### `@qa-agent`

Escopo natural:

- `src/__tests__/`
- revisão de cobertura
- identificação de regressão

### Papel de documentação

Escopo natural:

- `README.md`
- `CLAUDE.md`
- `docs/`

### Papel de UI

Escopo natural:

- `src/design-system/`
- `src/components/`

### Papel de dados

Escopo natural:

- `src/api/`
- `src/hooks/`
- `src/sdui/parser.ts`

> Esses papéis podem existir apenas como estratégia operacional da sessão. Não os documente como agentes oficiais do repositório se o arquivo correspondente não existir em `.claude/agents/`.

---

## Sequência segura para tarefas frequentes

### 1. Ajuste visual de card

Pode paralelizar com testes de snapshot/unitário, desde que o contrato `CardProps` não mude.

### 2. Novo token visual

Pode ser tratado junto com revisão dos atoms e ajuste de documentação curta.

### 3. Mudança no parser

Sessão única ou coordenação extremamente curta. Sempre revalidar:

- tipos centrais
- registry
- impacto em `HomeScreen`
- testes unitários de parser

### 4. Mudança na navegação

Sessão única. Hoje o projeto usa drawer visível com tabs ocultas para roteamento interno.

### 5. Revisão de documentação

Pode ser paralelizada com QA, desde que a implementação já esteja estabilizada.

---

## Checklist de consistência antes de concluir uma sessão

- a documentação continua coerente com o código real?
- o texto cita apenas arquivos versionados?
- o mock ainda depende de `EXPO_PUBLIC_USE_MOCK=true` e `page === 4`?
- a navegação ainda está descrita como drawer + tabs ocultas?
- o parser continua alinhado com o que o README afirma?
- houve mudança que exige atualizar `docs/proposta-tecnica.md`?

---

## Comandos úteis

```bash
# testes
npm test
npm run test:watch
npm run test:coverage
npm run test:ci

# execução local
npx expo start
npx expo run:android

# builds EAS
npx eas build --platform android --profile preview
npx eas build --platform android --profile mock
npx eas build --platform android --profile production
```

---

## Anti-padrões neste projeto

- spawnar agentes em paralelo para editar `registry.ts` e `HomeScreen.tsx`
- documentar arquivos inexistentes como “fonte da verdade”
- manter instruções antigas de dependências não presentes no `package.json`
- descrever o mock como global quando ele só entra na página 4
- tratar a feature de IA como ativa sem validar o estado real da `HomeScreen`

---

## Resumo operacional

Se a tarefa mexe em arquitetura, contratos ou navegação: **sessão única**.  
Se a tarefa mexe em documentação, testes ou UI isolada: **paralelismo controlado**.  
Se existir dúvida sobre dependência entre arquivos: **não paralelize**.
