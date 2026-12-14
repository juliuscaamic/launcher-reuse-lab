import { store, TaskError } from '@/lib/tasks';

export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(store.list());
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  try {
    return Response.json(store.create(String(body?.title ?? '')), { status: 201 });
  } catch (e) {
    if (e instanceof TaskError) return Response.json({ error: e.message }, { status: e.status });
    throw e;
  }
}
