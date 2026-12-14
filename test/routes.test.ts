import { expect, test } from 'vitest';
import { GET as health } from '@/app/api/health/route';
import { GET as list, POST as create } from '@/app/api/tasks/route';
import { DELETE as remove, PATCH as complete } from '@/app/api/tasks/[id]/route';

const ctx = (id: string) => ({ params: Promise.resolve({ id }) });
const post = (body: unknown) => new Request('http://x/api/tasks', { method: 'POST', body: JSON.stringify(body) });

test('health answers ok', async () => {
  const res = health();
  expect(res.status).toBe(200);
  expect((await res.json()).ok).toBe(true);
});

test('task routes: create, complete, delete, errors', async () => {
  const made = await create(post({ title: 'Route task' }));
  expect(made.status).toBe(201);
  const { id } = await made.json();
  expect((await (await complete(new Request('http://x'), ctx(id))).json()).done).toBe(true);
  expect((await remove(new Request('http://x'), ctx(id))).status).toBe(204);
  expect((await remove(new Request('http://x'), ctx(id))).status).toBe(404);
  expect((await create(post({ title: '' }))).status).toBe(400);
  expect((await list().json()).some((t: { id: string }) => t.id === id)).toBe(false);
});
