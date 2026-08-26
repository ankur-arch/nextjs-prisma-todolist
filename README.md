# Todo lists

Next.js 16 + Prisma 8 (`prisma@latest`, `@prisma/orm-postgres`) app for managing todo lists.

## Run it

1. `pnpm install`
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to a PostgreSQL 15+ database
3. `pnpm db:init` (applies `src/prisma/contract.prisma` to the database)
4. `pnpm dev`, then open http://localhost:3000

## Change the schema

Edit `src/prisma/contract.prisma`, then run `pnpm contract:emit` and `pnpm db:update`.

## Where things live

- `src/prisma/contract.prisma`: the data contract (TodoList, Todo)
- `src/prisma/db.ts`: the Prisma 8 client
- `src/app/actions.ts`: server actions for create, toggle, delete
- `src/app/page.tsx` and `src/app/lists/[id]/page.tsx`: the pages
