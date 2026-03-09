# TaskHub Frontend

Interface web para gerenciamento de tarefas com suporte a organizações (times). Desenvolvido com React 19, Vite e Tailwind CSS.

## Tecnologias

- **React 19** — library de componentes
- **Vite 6** — build tool rápido
- **React Router v7** — navegação client-side
- **Axios** — cliente HTTP com interceptores JWT
- **Tailwind CSS v4** — utility-first styling
- **Vitest + React Testing Library** — testes unitários

## Funcionalidades

- ✅ Autenticação JWT (login/registro/logout)
- ✅ Dashboard kanban com 3 colunas (Em Espera, Em Andamento, Concluído)
- ✅ Tarefas pessoais (apenas o usuário vê)
- ✅ Organizações (times) — criar, entrar via chave de acesso
- ✅ Tarefas compartilhadas em organizações (todos os membros veem)
- ✅ Atribuição de tarefas a membros da organização
- ✅ Indicador visual de prazos vencidos (vermelho)
- ✅ Filtros por status e busca por texto
- ✅ Design responsivo (desktop e mobile)
- ✅ Modo escuro/claro (via Tailwind)

## Setup

### Pré-requisitos
- Node.js 20+
- Backend rodando em http://localhost:3000

### Instalação

```bash
npm install
```

### Variáveis de Ambiente

Crie um arquivo `.env`:

```
VITE_API_URL=http://localhost:3000
```

### Desenvolvimento

```bash
npm run dev
```

Abre em http://localhost:5173 com hot reload automático.

### Build para Produção

```bash
npm run build
```

Gera arquivos otimizados em `dist/`.

## Testes

```bash
npm test              # executar uma vez
npm run test:watch    # modo watch
```

Cobertura de testes:
- Hooks customizados (`useTasks`)
- Componentes principais (`TaskCard`, `TaskForm`, `KanbanBoard`)
- Integração com API (mocks de Axios)

## Estrutura do Projeto

```
src/
├── components/
│   ├── ui/                       # Componentes reutilizáveis
│   │   ├── Button.jsx            # Botão com variantes
│   │   ├── Input.jsx             # Input com validação
│   │   ├── Alert.jsx             # Alertas (erro/sucesso)
│   │   └── PasswordStrengthMeter.jsx
│   ├── auth/                     # Layout de autenticação
│   │   ├── AuthLayout.jsx
│   │   └── AuthHeader.jsx
│   ├── KanbanBoard.jsx           # Quadro de tarefas
│   ├── KanbanColumn.jsx          # Coluna (status)
│   ├── TaskCard.jsx              # Card da tarefa
│   ├── TaskForm.jsx              # Modal criar/editar
│   ├── TaskFilter.jsx            # Filtros (status, busca)
│   ├── OrganizationSwitcher.jsx  # Menu de orgs
│   ├── OrganizationModal.jsx     # Modal criar/entrar org
│   └── Weather.jsx               # Widget de clima
├── contexts/
│   ├── AuthContext.jsx           # Autenticação (login/logout)
│   └── OrganizationContext.jsx   # Gerenciamento de organizações
├── hooks/
│   └── useTasks.js               # Lógica de tarefas (CRUD + agrupamento por status)
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Tasks.jsx                 # Página principal (kanban)
├── services/
│   └── api.js                    # Cliente Axios com interceptores
├── utils/
│   └── validation.js             # Validações (email, força de senha)
└── App.jsx                       # Roteamento principal
```

## Fluxo de Autenticação

1. Usuário entra em `/register` ou `/login`
2. Backend retorna JWT
3. Token é armazenado em `localStorage`
4. Interceptor Axios adiciona `Authorization: Bearer <token>` automaticamente
5. Se token expirar (401), redireciona para login

## Fluxo de Organizações

1. **Modo Pessoal**: Usuário vê apenas suas tarefas
2. **Criar Org**: Define nome + chave de acesso (compartilhável)
3. **Entrar em Org**: Cola a chave recebida, vira membro
4. **Switcher**: Dropdown seleciona entre "Pessoal" ou organização ativa
5. **Tarefas de Org**: Todos os membros veem, atribuição via dropdown
