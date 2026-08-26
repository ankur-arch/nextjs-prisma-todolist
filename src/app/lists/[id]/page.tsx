import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/prisma/db';
import { addTodo, deleteList, deleteTodo, toggleTodo } from '../../actions';

export const dynamic = 'force-dynamic';

export default async function ListPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const list = await db.orm.public.TodoList.first({ id });
  if (!list) notFound();
  const rows = await db.orm.public.Todo
    .where({ listId: id })
    .orderBy((t) => t.createdAt.asc())
    .all();
  const todos = [...rows].sort((a, b) => Number(a.done) - Number(b.done));

  return (
    <main className="mx-auto max-w-xl p-8">
      <Link href="/" className="text-sm text-zinc-500 hover:underline">
        ← All lists
      </Link>
      <div className="mt-2 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{list.title}</h1>
        <form action={deleteList}>
          <input type="hidden" name="id" value={list.id} />
          <button className="text-sm text-red-600 hover:underline">Delete list</button>
        </form>
      </div>

      <form action={addTodo} className="mt-6 flex gap-2">
        <input type="hidden" name="listId" value={list.id} />
        <input
          name="title"
          placeholder="What needs doing?"
          required
          className="flex-1 rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button className="rounded bg-zinc-900 px-4 py-2 text-white dark:bg-white dark:text-zinc-900">
          Add
        </button>
      </form>

      <ul className="mt-8 divide-y divide-zinc-200 dark:divide-zinc-800">
        {todos.length === 0 && <li className="py-4 text-zinc-500">Nothing here yet.</li>}
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-3 py-3">
            <form action={toggleTodo}>
              <input type="hidden" name="id" value={todo.id} />
              <input type="hidden" name="listId" value={list.id} />
              <input type="hidden" name="done" value={String(todo.done)} />
              <button
                aria-label={todo.done ? 'Mark as not done' : 'Mark as done'}
                className="h-5 w-5 rounded border border-zinc-400 text-xs leading-none"
              >
                {todo.done ? '✓' : ''}
              </button>
            </form>
            <span className={`flex-1 ${todo.done ? 'text-zinc-400 line-through' : ''}`}>{todo.title}</span>
            <form action={deleteTodo}>
              <input type="hidden" name="id" value={todo.id} />
              <input type="hidden" name="listId" value={list.id} />
              <button className="text-sm text-zinc-400 hover:text-red-600">Remove</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
