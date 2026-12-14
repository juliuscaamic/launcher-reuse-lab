import { store, TaskError } from '@/lib/tasks';

type Ctx = { params: Promise<{ id: string }> };

function fail(e: unknown) {
  if (e instanceof TaskError) return Response.json({ error: e.message }, { status: e.status });
  throw e;
}

export async function PATCH(_request: Request, { params }: Ctx) {
  const { id } = await params;
  try {
    return Response.json(store.complete(id));
  } catch (e) {
    return fail(e);
  }
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const { id } = await params;
  try {
    store.remove(id);
    return new Response(null, { status: 204 });
  } catch (e) {
    return fail(e);
  }
}
