import Link from 'next/link';
import { db } from '@/prisma/db';
import { createList } from './actions';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const lists = await db.orm.public.TodoList
    .include('todos', (todos) => todos.combine({ total: todos.count(), open: todos.where({ done: false }).count() }))
    .orderBy((l) => l.createdAt.desc())
    .all();

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-semibold">Todo lists</h1>

      <form action={createList} className="mt-6 flex gap-2">
        <input
          name="title"
          placeholder="New list name"
          required
          className="flex-1 rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button className="rounded bg-zinc-900 px-4 py-2 text-white dark:bg-white dark:text-zinc-900">
          Create
        </button>
      </form>

      <ul className="mt-8 divide-y divide-zinc-200 dark:divide-zinc-800">
        {lists.length === 0 && <li className="py-4 text-zinc-500">No lists yet. Create one above.</li>}
        {lists.map((list) => (
          <li key={list.id} className="flex items-center justify-between py-3">
            <Link href={`/lists/${list.id}`} className="font-medium hover:underline">
              {list.title}
            </Link>
            <span className="text-sm text-zinc-500">
              {list.todos.open} open / {list.todos.total} total
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
