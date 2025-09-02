# DOT Digital API

API para gerenciamento de cursos, turmas e matrículas da DOT Digital.

## Descrição

Este projeto é uma API RESTful desenvolvida com NestJS para gerenciar cursos, turmas, usuários e matrículas da DOT Digital. A API permite criar, atualizar, deletar e consultar cursos, turmas, usuários e matrículas.

## Tecnologias Utilizadas

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Docker
- Swagger

## Pré-requisitos

- Node.js (v16 ou superior)
- npm ou yarn
- Docker e Docker Compose

## Instalação

### Método 1: Usando Docker (Recomendado)

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/backend-dot-digital.git
cd backend-dot-digital
```

2. Inicie os serviços com Docker Compose:

```bash
docker-compose up -d
```

Isso iniciará automaticamente:

- Banco de dados PostgreSQL na porta 5432
- API NestJS na porta 3000

3. Execute as migrações do Prisma (dentro do container):

```bash
docker exec dot_digital_api yarn prisma migrate dev
```

### Método 2: Instalação Local

1. Clone o repositório:

```bash
git clone https://github.com/M4rcoos/backend-dot-group.git
cd backend-dot-digital
```

2. Instale as dependências:

```bash
yarn install
```

3. Configure o banco de dados:

```bash
# Ajuste o arquivo .env na raiz do projeto com as configurações do banco de dados
# Execute as migrações do Prisma
yarn prisma migrate dev
```

4. Inicie a aplicação:

```bash
yarn start:dev
```

## Documentação da API

A documentação da API está disponível através do Swagger UI. Após iniciar a aplicação, acesse:

```
http://localhost:3333/api || http://localhost:3001/api
```

## Estrutura do Projeto

O projeto segue uma arquitetura limpa (Clean Architecture) com as seguintes camadas:

- **Entities**: Definição das entidades de domínio (Course, Class, User, Enrollment)
- **Repositories**: Interfaces para acesso a dados
- **Use Cases**: Implementação dos casos de uso da aplicação
- **Infra**: Implementações concretas de repositórios, controladores HTTP, DTOs, etc.

## Endpoints Principais

### Cursos

- `POST /courses` - Criar um novo curso
- `PUT /courses/:id` - Atualizar um curso existente
- `DELETE /courses/:id` - Deletar um curso
- `GET /courses/:id` - Buscar curso por ID
- `GET /courses` - Listar cursos disponíveis (com filtros opcionais)

### Turmas

- `POST /classes` - Criar uma nova turma
- `PUT /classes/:id` - Atualizar uma turma existente
- `DELETE /classes/:classeId/courses/courseId` - Deletar uma turma

### Usuários

- `POST /users` - Criar um novo usuário
- `DELETE /users/:id` - Deletar um usuário

### Matrículas

- `POST /enrollments` - Matricular um usuário em uma turma
- `GET /enrollments/user/:userId` - Listar matrículas de um usuário

## Testes

Para executar os testes:

```bash
yarn test
```
