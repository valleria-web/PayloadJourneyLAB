import { authorized } from '@/lib/experiments/milchkonfekt/access';
import { DomainError, indicators } from '@/lib/experiments/milchkonfekt/model';
import { foundation, history, project } from '@/lib/experiments/milchkonfekt/storage';
import { mutate } from '@/lib/experiments/milchkonfekt/service';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
async function handle(request: Request) {
  const reply = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
  if (!authorized(request)) return reply({ error: 'Acesso local autorizado necessário.' }, 403);
  try {
    if (request.method === 'GET') {
      const events = await history();
      const entries = project(events);
      return reply({ experiment: await foundation(), entries, events, indicators: indicators(entries) });
    }
    if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'Use application/json.' }, 415);
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 64000) return reply({ error: 'Payload muito grande.' }, 413);
    let body;
    try { body = JSON.parse(raw); } catch { return reply({ error: 'JSON inválido.' }, 400); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return reply({ error: 'Payload inválido.' }, 400);
    return reply(await mutate(request.method, body), request.method === 'POST' ? 201 : 200);
  } catch (error) {
    if (error instanceof DomainError) return reply({ error: error.message }, error.status);
    console.error('Milchkonfekt storage failure', error);
    return reply({ error: 'Não foi possível acessar o arquivo. Preserve os dados e verifique o servidor.' }, 500);
  }
}
export { handle as GET, handle as POST, handle as PATCH, handle as DELETE };
