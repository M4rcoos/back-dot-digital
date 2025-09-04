# DOT Digital API

API para gerenciamento de cursos, turmas e matrículas da DOT Digital.

## Descrição

Este projeto é uma API RESTful desenvolvida com NestJS para gerenciar cursos, turmas, usuários e matrículas. A API permite criar, atualizar, deletar e consultar cursos, turmas, usuários e matrículas.

## Tecnologias Utilizadas

- NestJS
- TypeScript
- Prisma ORM
- Mysql
- Docker
- Swagger

## Pré-requisitos

- Node.js (v16 ou superior)
- npm ou yarn
- Docker e Docker Compose

# OBS: esse projeto tem duas maneiras de rodar a api, no env voce tem duas conexão com banco 1 é para iniciar api e conectar com docker e a outra pra iniciar api e conectar localhost!
## Instalação

### Método 1: Usando Docker (Recomendado)

1. Extraia a pasta se tiver em ZIP
```bash
cd backend-dot-digital
```

2. Inicie os serviços com Docker Compose:

```bash
docker-compose up -d
```

Isso iniciará automaticamente:

- Banco de dados Mysql na porta 3306
- API NestJS na porta 3333
- Execute as migrações do Prisma (dentro do container)
- Executar a sedds e criar alguns dados no banco!


### Método 2: Instalação Local

1. Abra o projeto descompactado

```bash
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
http://localhost:3333/api 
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
- `GET /users` - Listar usuarios
- `POST /users` - Criar um novo usuário
- `DELETE /users/:id` - Deletar um usuário

### Matrículas

- `POST /enrollments` - Matricular um usuário em uma turma
- `GET /enrollments/user/:email` - Listar Matriculas do usuario

### Temas

- `GET /themes` - Listar temas

## Testes

Para executar os testes:
## Fiz testes somente nas entidades, por conta do tempo e prazo, mais demonstrei que tenho conhecimento em testes unitários!

```bash
yarn test
```

# Quero agradecer a oportunidade de participar do processo, algumas coisas ficou faltando, mais demonstrei o maximo meu conhecimento em organização, arquitetura e raciocinio lógico!

