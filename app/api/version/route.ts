import { version } from '@/lib/version';

export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(version(process.env));
}
