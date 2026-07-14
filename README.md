# Gastos Residenciais

Sistema de controle de gastos residenciais desenvolvido com **.NET 8** no backend e **React + TypeScript** no frontend, com persistência via **SQLite**.

---

## Sumário

- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Como Instalar](#como-instalar)
- [Como Executar](#como-executar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Regras de Negócio](#regras-de-negócio)
- [Endpoints da API](#endpoints-da-api)
- [Decisões Técnicas](#decisões-técnicas)
- [Possíveis Melhorias Futuras](#possíveis-melhorias-futuras)

---

## Tecnologias Utilizadas

### Backend
| Tecnologia | Versão | Motivo |
|---|---|---|
| .NET | 8 | Versão LTS atual, boa performance |
| ASP.NET Core Web API | 8 | Framework web robusto e maduro |
| Entity Framework Core | 8 | ORM para mapeamento objeto-relacional |
| SQLite | — | Banco de dados leve, sem necessidade de servidor |
| Swashbuckle (Swagger) | 6.5 | Documentação automática da API |

### Frontend
| Tecnologia | Versão | Motivo |
|---|---|---|
| React | 18 | Biblioteca de UI amplamente adotada |
| TypeScript | 5 | Tipagem estática para menos bugs |
| Vite | 5 | Build tool rápido para desenvolvimento |
| Axios | 1.6 | Cliente HTTP com melhor tratamento de erros que fetch |
| React Router DOM | 6 | Navegação entre páginas SPA |

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/) e npm
- [dotnet-ef (Entity Framework Tools)](https://learn.microsoft.com/en-us/ef/core/cli/dotnet) *(opcional — apenas se quiser criar novas migrations)*

Para instalar o dotnet-ef globalmente:
```bash
dotnet tool install --global dotnet-ef
```

---

## Como Instalar

### Backend

```bash
# Entre na pasta do backend
cd backend

# Restaure as dependências NuGet
dotnet restore
```

### Frontend

```bash
# Entre na pasta do frontend
cd frontend

# Instale as dependências npm
npm install
```

---

## Como Executar

### 1. Executar o Backend

```bash
cd backend
dotnet run
```

O servidor iniciará em `http://localhost:5000`.

> **Banco de dados automático:** ao iniciar, o backend verifica se o arquivo `gastos.db` existe. Se não existir, cria o banco e aplica as migrations automaticamente. Não é necessário nenhum comando extra.

O **Swagger UI** estará disponível em `http://localhost:5000/swagger` para testar os endpoints diretamente.

### 2. Executar o Frontend

Em um novo terminal:

```bash
cd frontend
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

---

## Como Criar o Banco / Rodar Migrations

O banco **é criado automaticamente** quando o backend é iniciado. O `Program.cs` chama `db.Database.MigrateAsync()` na startup, o que:

1. Cria o arquivo `gastos.db` se ele não existir.
2. Aplica todas as migrations pendentes.

**Se quiser recriar o banco do zero:**
```bash
# No diretório backend
rm gastos.db   # Linux/macOS
del gastos.db  # Windows

# Depois inicie o backend normalmente
dotnet run
```

**Se quiser criar novas migrations** após alterar as entidades:
```bash
cd backend
dotnet ef migrations add NomeDaMigration
dotnet ef database update  # opcional, pois a startup já aplica
```

---

## Estrutura do Projeto

```
/
├── backend/
│   ├── Controllers/
│   │   ├── PessoasController.cs      # Endpoints de pessoas
│   │   ├── TransacoesController.cs   # Endpoints de transações
│   │   └── ResumoController.cs       # Endpoint de resumo financeiro
│   ├── Data/
│   │   └── AppDbContext.cs           # Contexto do Entity Framework
│   ├── DTOs/
│   │   ├── PessoaDtos.cs             # Request/Response de pessoa
│   │   ├── TransacaoDtos.cs          # Request/Response de transação
│   │   └── ResumoDtos.cs             # DTO de resumo financeiro
│   ├── Entities/
│   │   ├── Pessoa.cs                 # Entidade de pessoa
│   │   └── Transacao.cs             # Entidade de transação
│   ├── Migrations/                   # Migrations do EF Core
│   ├── Repositories/
│   │   ├── IPessoaRepository.cs
│   │   ├── PessoaRepository.cs
│   │   ├── ITransacaoRepository.cs
│   │   └── TransacaoRepository.cs
│   ├── Services/
│   │   ├── IPessoaService.cs
│   │   ├── PessoaService.cs
│   │   ├── ITransacaoService.cs
│   │   ├── TransacaoService.cs
│   │   ├── IResumoService.cs
│   │   └── ResumoService.cs
│   ├── Program.cs                    # Configuração da aplicação
│   ├── appsettings.json
│   └── GastosResidenciais.csproj
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── PessoaForm.tsx
│   │   │   ├── PessoaList.tsx
│   │   │   ├── TransacaoForm.tsx
│   │   │   ├── TransacaoList.tsx
│   │   │   └── ToastContainer.tsx
│   │   ├── pages/
│   │   │   ├── PessoasPage.tsx
│   │   │   ├── TransacoesPage.tsx
│   │   │   └── ResumoPage.tsx
│   │   ├── services/
│   │   │   ├── api.ts                # Instância Axios configurada
│   │   │   ├── pessoaService.ts
│   │   │   ├── transacaoService.ts
│   │   │   └── resumoService.ts
│   │   ├── types/
│   │   │   └── index.ts              # Tipos TypeScript
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css                 # Design system CSS
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
└── README.md
```

---

## Regras de Negócio

### 1. Tipos de Transação
As transações têm apenas dois tipos aceitos:
- **`Receita`** — entrada de dinheiro (ex: salário, freelance)
- **`Despesa`** — saída de dinheiro (ex: aluguel, supermercado)

### 2. Restrição para Menores de 18 Anos
> **Pessoas com menos de 18 anos só podem cadastrar transações do tipo `Despesa`.**

Caso tente cadastrar uma `Receita` para um menor de idade, o sistema retorna:
- **HTTP 400 Bad Request**
- Mensagem: *"Menores de idade só podem possuir despesas."*

**Motivação:** O sistema é voltado para controle de gastos residenciais onde, por convenção do domínio, menores de idade são tratados como dependentes — eles possuem despesas mas não possuem fontes de receita própria dentro do contexto residencial.

### 3. Exclusão em Cascata
> **Ao excluir uma pessoa, todas as suas transações são removidas automaticamente.**

Implementado via `DeleteBehavior.Cascade` no Entity Framework, garantindo a integridade referencial no banco.

O usuário é alertado com um `confirm()` antes de confirmar a exclusão.

### 4. Transação Exige Pessoa Existente
Toda transação deve estar vinculada a uma pessoa cadastrada. Se o `PessoaId` não existir, retorna **HTTP 404**.

### 5. Não há edição ou exclusão de transações
Conforme o escopo do desafio, transações são **imutáveis** após criadas. Não há endpoints de `PUT`/`PATCH`/`DELETE` para transações.

---

## Endpoints da API

### Pessoas

| Método | Rota | Descrição | Resposta |
|--------|------|-----------|----------|
| `GET` | `/api/pessoas` | Lista todas as pessoas | `200 OK` |
| `POST` | `/api/pessoas` | Cria uma pessoa | `201 Created` |
| `DELETE` | `/api/pessoas/{id}` | Exclui pessoa e suas transações | `204 No Content` |

**POST /api/pessoas — Body:**
```json
{
  "nome": "Maria Oliveira",
  "idade": 30
}
```

### Transações

| Método | Rota | Descrição | Resposta |
|--------|------|-----------|----------|
| `GET` | `/api/transacoes` | Lista todas as transações | `200 OK` |
| `POST` | `/api/transacoes` | Cria uma transação | `201 Created` |

**POST /api/transacoes — Body:**
```json
{
  "descricao": "Aluguel",
  "valor": 1500.00,
  "tipo": "Despesa",
  "pessoaId": 1
}
```

### Resumo

| Método | Rota | Descrição | Resposta |
|--------|------|-----------|----------|
| `GET` | `/api/resumo` | Totais por pessoa + totais gerais | `200 OK` |

---

## Decisões Técnicas

### Por que separar Repository de Service?
Para isolar a lógica de acesso a dados da lógica de negócio. O Service sabe **o que** fazer; o Repository sabe **como** acessar o banco. Isso facilita testes e manutenção sem criar abstrações desnecessárias.

### Por que SQLite?
Não requer instalação de servidor, o banco fica em um único arquivo (`gastos.db`) na raiz do projeto, ideal para o escopo do desafio.

### Por que Axios no frontend?
Axios intercepta erros HTTP automaticamente e retorna o body do erro em `error.response.data`, simplificando o tratamento de erros de negócio vindos do backend.

### Por que sem Context API ou Redux?
O estado de cada página é local e simples. Não há compartilhamento de estado entre páginas que justifique uma solução mais complexa.

### Por que migrations manuais?
O terminal de geração de migrations apresentou restrições de permissão no ambiente de desenvolvimento. As migrations foram criadas manualmente seguindo o padrão do EF Core, garantindo o mesmo resultado.

---

## Possíveis Melhorias Futuras

| Melhoria | Descrição |
|---|---|
| Autenticação | Login com JWT para multi-usuário |
| Filtros | Filtrar transações por pessoa, tipo ou período |
| Paginação | Paginação de transações para grandes volumes |
| Edição de Pessoa | Permitir atualizar nome e idade |
| Categorias | Adicionar categorias às transações (alimentação, transporte...) |
| Gráficos | Visualização em charts (pizza, barras) no resumo |
| Exportação | Exportar dados para CSV/PDF |
| Testes | Testes unitários no Service e testes de integração na API |
| Docker | Containerização para facilitar deploy |
| PostgreSQL | Suporte a banco mais robusto para produção |

---

## Licença

Projeto desenvolvido como desafio técnico. Livre para uso educacional.
