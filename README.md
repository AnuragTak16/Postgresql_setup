## install package like

```bash
npm init -y
npm install express pg dotenv cors
npm install -D nodemon
```

## install typescript package like

```bash
npm install -D typescript ts-node-dev @types/node @types/express @types/cors prisma
```

## Create typescript config file like

```bash
npx tsc --init
```

## update some scripts like

```bash
{
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

## now run script like

```bash
npm run dev
```

## setup prisma and database

```bash
npx prisma init
```

## now run prisma like

```bash
npm run dev
```

## add model in prisma schema

```
model User {
  id    Int    @id @default(autoincrement())
  name  String
  email String @unique
}
```

## run migrate command

```bash
npx prisma migrate dev --name init

 -- Prisma will:
- Create database tables
- Generate Prisma Client
- errror when db is not there
```

## Prisma generate command

````bash
npx prisma generate

-- here we face some error
path error and also generated error
so we use

generator client {
  provider = "prisma-client-js"

}


## install @prisma/adapter-pg

```bash
npm install @prisma/adapter-pg
````

## use ESM

```

because we face a es6 import error
npm install -D tsx

scripts changes
scripts": {
"dev": "tsx watch src/index.ts",
"build": "tsc",
"start": "node dist/index.js"
}

```

```bash
npx tsx src/index.ts
```
