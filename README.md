
# StockWise

Sistema Full Stack de gestão de estoque com previsão inteligente de demanda.

## Sobre o projeto

O **StockWise** é um projeto desenvolvido com o objetivo de aprender e aplicar conceitos de desenvolvimento de software, utilizando tecnologias, padrões de arquitetura e boas práticas adotadas no mercado.

A aplicação será destinada à gestão de estoque de pequenas empresas, permitindo o cadastro de produtos, registro de movimentações, controle de saldo e análise de vendas.

Futuramente, o sistema contará com funcionalidades de Machine Learning para prever demandas e sugerir reposições de estoque.

## Tecnologias previstas

- **TypeScript:** desenvolvimento com tipagem estática.
- **Node.js e Express:** desenvolvimento da API REST.
- **React:** interface web.
- **PostgreSQL:** banco de dados relacional.
- **Prisma ORM:** acesso e modelagem do banco.
- **Zod:** validação de dados.
- **JWT e Argon2id:** autenticação e segurança.
- **Docker e Docker Compose:** conteinerização.
- **Python:** Machine Learning.
- **node:test:** testes automatizados.
- **Git e GitHub:** versionamento.

As tecnologias serão incorporadas progressivamente, conforme o roadmap.

## Estrutura inicial

```text
stockwise/
├── apps/
│   └── api/
│       ├── src/
│       │   └── index.ts
│       ├── package.json
│       ├── package-lock.json
│       └── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

## Entrega 01 — Ambiente e versionamento

**Objetivo:** configurar o ambiente inicial de desenvolvimento, estabelecendo uma base para a implementação da API.

### Configurações realizadas

- Inicialização do projeto Node.js com npm.
- Instalação e configuração do TypeScript.
- Ativação da tipagem estrita (`strict: true`).
- Configuração de módulos ES (`NodeNext`).
- Configuração da verificação de tipos com `noEmit`.
- Execução direta de TypeScript utilizando Node.js.
- Configuração do Git e dos arquivos de ambiente.

### Decisão técnica: TypeScript sem geração de JavaScript

Durante o desenvolvimento, o projeto utiliza execução direta de arquivos TypeScript com o recurso de remoção de tipos do Node.js.

O `tsconfig.json` utiliza `noEmit: true`, impedindo a geração de arquivos JavaScript pelo compilador TypeScript.

A verificação estática de tipos é realizada separadamente pelo comando `npm run typecheck`, pois o Node.js não verifica tipos durante a execução.

**Vantagens:**
- Ambiente inicial mais simples.
- Ausência de arquivos JavaScript gerados.
- Verificação estática de tipos independente da execução.

**Limitação:** a execução direta exige sintaxes TypeScript compatíveis com o suporte nativo do Node.js. A adoção de um processo de build poderá ser reavaliada conforme o projeto evoluir.

## Como executar

### Pré-requisitos

- Node.js compatível com execução direta de TypeScript (ambiente inicial: v22.21.0).
- npm.
- Git.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/Israel686/StockWise.git
```

Acesse a pasta da API:

```bash
cd StockWise/apps/api
```

Instale as dependências:

```bash
npm ci
```

### Executar em desenvolvimento

```bash
npm run dev
```

O Node.js executará o arquivo `src/index.ts` e monitorará alterações.

### Verificar a tipagem

```bash
npm run typecheck
```

O TypeScript verificará o código sem gerar arquivos JavaScript.

### Executar normalmente

```bash
npm start
```

## Variáveis de ambiente

O arquivo `.env.example` documenta variáveis previstas para a aplicação.

```env
PORT=3000
```

A variável `PORT` será utilizada quando o servidor HTTP for implementado. Ela ainda não é necessária para executar o programa inicial.

Arquivos `.env` com configurações privadas não devem ser versionados.

## Roadmap

O projeto está organizado em 14 entregas progressivas, incluindo:

1. Ambiente e versionamento.
2. Primeira API REST.
3. Camadas, validação e testes.
4. PostgreSQL e Prisma.
5. Domínio de estoque.
6. Autenticação e segurança.
7. Permissões e testes de integração.
8. React e interface inicial.
9. Integração Full Stack.
10. Docker Compose e CI.
11. Preparação de dados para ML.
12. Treinamento e avaliação do modelo.
13. Integração de Machine Learning.
14. Qualidade, documentação e deploy.

## Status do projeto

**Entrega atual:** 01 — Ambiente e versionamento.

**Próxima entrega:** 02 — Primeira API REST com Node.js, TypeScript e Express.

## Objetivo de aprendizagem

O desenvolvimento será realizado de maneira incremental, priorizando a compreensão dos conceitos, a aplicação de boas práticas, a investigação de erros e a documentação das decisões técnicas.
