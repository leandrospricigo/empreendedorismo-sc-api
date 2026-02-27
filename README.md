# Empreendedorismo SC API

API REST para gerenciamento de empreendedorismo em Santa Catarina, usando NestJS e TypeORM com banco SQLite. O projeto organiza os recursos por modulo, com camadas de controller, service, DTOs e entidades.

## Tecnologias utilizadas

- Node.js
- TypeScript
- NestJS
- TypeORM
- SQLite
- Swagger (documentacao)
- Jest (testes)
- ESLint + Prettier (qualidade de codigo)

## Estrutura do projeto

```
src/
  app.controller.ts
  app.service.ts
  app.module.ts
  main.ts
  seed.ts
  typeorm-data-source.ts
  empreendimentos/
    empreendimentos.controller.ts
    empreendimentos.service.ts
    empreendimentos.module.ts
    dto/
      create-empreendimento.dto.ts
      update-empreendimento.dto.ts
    entities/
      empreendimento.entity.ts
  migrations/
test/
  app.e2e-spec.ts
  jest-e2e.json
```

## Como executar

### Requisitos

- Node.js 18+ (recomendado)
- npm

### Instalacao

```bash
npm install
```

### Executar em desenvolvimento

```bash
npm run start:dev
```

### Executar em producao

```bash
npm run build
npm run start:prod
```

### Migrations

```bash
# gerar migration
npm run migration:generate

# aplicar migrations
npm run migration:run

# reverter ultima migration
npm run migration:revert
```

### Documentacao Swagger

A documentacao interativa da API e gerada pelo Swagger. Com a aplicacao em execucao, acesse:

- http://localhost:3000/api

## Pacotes e versoes

### Dependencias

- @nestjs/common: ^11.0.1
- @nestjs/core: ^11.0.1
- @nestjs/mapped-types: *
- @nestjs/platform-express: ^11.0.1
- @nestjs/swagger: ^11.2.6
- @nestjs/typeorm: ^11.0.0
- class-transformer: ^0.5.1
- class-validator: ^0.14.1
- reflect-metadata: ^0.2.2
- rxjs: ^7.8.1
- sqlite3: ^5.1.7
- swagger-ui-express: ^5.0.1
- typeorm: ^0.3.28

### Dependencias de desenvolvimento

- @eslint/eslintrc: ^3.2.0
- @eslint/js: ^9.18.0
- @nestjs/cli: ^11.0.0
- @nestjs/schematics: ^11.0.0
- @nestjs/testing: ^11.0.1
- @swc/cli: ^0.6.0
- @swc/core: ^1.10.7
- @types/express: ^5.0.0
- @types/jest: ^29.5.14
- @types/node: ^22.10.7
- @types/supertest: ^6.0.2
- eslint: ^9.18.0
- eslint-config-prettier: ^10.0.1
- eslint-plugin-prettier: ^5.2.2
- globals: ^16.0.0
- jest: ^29.7.0
- prettier: ^3.4.2
- source-map-support: ^0.5.21
- supertest: ^7.0.0
- ts-jest: ^29.2.5
- ts-loader: ^9.5.2
- ts-node: ^10.9.2
- tsconfig-paths: ^4.2.0
- typeorm-ts-node-commonjs: ^0.3.20
- typescript: ^5.7.3
- typescript-eslint: ^8.20.0

