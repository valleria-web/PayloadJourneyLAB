import { randomUUID } from 'node:crypto';
import { collections, DomainError, validate, type Collection, type Entry } from './model';
import { commit, project, defaultRoot } from './storage';

export async function mutate(method: string, body: Record<string, unknown>, root = defaultRoot) {
  const collection = body.collection as Collection;
  if (!collections.includes(collection)) throw new DomainError('Coleção inválida.');
  const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
  if (method !== 'POST' && (!reason || reason.length > 5000)) throw new DomainError('Informe o motivo da correção ou exclusão.');
  const data = method === 'DELETE' ? null : validate(collection, body.data);
  return commit(events => {
    const entries = project(events);
    const before = method === 'POST' ? null : entries.find(e => e.id === body.id && e.collection === collection);
    if (method !== 'POST' && (!before || before.deleted)) throw new DomainError('Registro não encontrado.', 404);
    if (before && before.revision !== body.revision) throw new DomainError('Registro alterado. Recarregue antes de corrigir.', 409);
    if (collection === 'milestones' && method !== 'DELETE' && entries.some(e => !e.deleted && e.collection === collection && e.data.title === data!.title && e.id !== before?.id)) throw new DomainError('Este marco já possui um registro. Edite o existente.', 409);
    const at = new Date().toISOString();
    const after: Entry = { id: before?.id ?? randomUUID(), collection, revision: (before?.revision ?? 0) + 1, createdAt: before?.createdAt ?? at, updatedAt: at, deleted: method === 'DELETE', data: data ?? before!.data };
    return { id: randomUUID(), at, reason: reason || 'Criação', before: before ?? null, after };
  }, root);
}
