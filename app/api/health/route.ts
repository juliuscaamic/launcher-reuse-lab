import { store } from '@/lib/tasks';

export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ ok: true, tasks: store.list().length });
}
