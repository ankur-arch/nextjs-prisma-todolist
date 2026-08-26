'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/prisma/db';

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

export async function createList(formData: FormData) {
  const title = text(formData, 'title');
  if (!title) return;
  const list = await db.orm.public.TodoList.create({ title });
  redirect(`/lists/${list.id}`);
}

export async function deleteList(formData: FormData) {
  const id = Number(formData.get('id'));
  await db.transaction(async (tx) => {
    await tx.orm.public.Todo.where({ listId: id }).deleteAll();
    await tx.orm.public.TodoList.where({ id }).delete();
  });
  redirect('/');
}

export async function addTodo(formData: FormData) {
  const listId = Number(formData.get('listId'));
  const title = text(formData, 'title');
  if (!title) return;
  await db.orm.public.Todo.create({ title, listId });
  revalidatePath(`/lists/${listId}`);
}

export async function toggleTodo(formData: FormData) {
  const id = Number(formData.get('id'));
  const listId = Number(formData.get('listId'));
  const done = formData.get('done') === 'true';
  await db.orm.public.Todo.where({ id }).update({ done: !done });
  revalidatePath(`/lists/${listId}`);
}

export async function deleteTodo(formData: FormData) {
  const id = Number(formData.get('id'));
  const listId = Number(formData.get('listId'));
  await db.orm.public.Todo.where({ id }).delete();
  revalidatePath(`/lists/${listId}`);
}
