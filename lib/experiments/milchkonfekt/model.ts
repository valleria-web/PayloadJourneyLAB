export const collections = ['transactions', 'production', 'milestones', 'journal', 'decisions', 'budget'] as const;
export type Collection = typeof collections[number];
export const milestones = ['Fundação do experimento', 'Regularização e autorização aplicável', 'Produção e padronização', 'Degustação e validação inicial', 'Primeira venda comercial', 'Rentabilidade recorrente comprovada', 'Autonomia operacional avaliada'];
export const statuses = ['Não iniciado', 'Em andamento', 'Concluído', 'Bloqueado'];
export type Entry = { id: string; collection: Collection; revision: number; createdAt: string; updatedAt: string; deleted: boolean; data: Record<string, string | number> };
export type Event = { id: string; at: string; reason: string; before: Entry | null; after: Entry };
export type Foundation = { monthlyIncome: number; monthlyContribution: number; household: string; market: string; period: string; scenario: { batches: number; cupsPerBatch: number; price: number; ingredients: number } };
export const fields: Record<Collection, Record<string, string>> = {
  transactions: { title: 'Descrição', date: 'Data (AAAA-MM-DD)', kind: 'Tipo: aporte, receita ou despesa', amount: 'Valor (€)', evidence: 'Evidência' },
  production: { title: 'Lote / produção', date: 'Data (AAAA-MM-DD)', quantity: 'Copinhos produzidos', minutes: 'Tempo dedicado (min)', learning: 'Aprendizagem', evidence: 'Evidência' },
  milestones: { title: 'Marco', date: 'Data (AAAA-MM-DD)', status: 'Estado', evidence: 'Evidência' },
  journal: { title: 'Acontecimento', date: 'Data (AAAA-MM-DD)', hypothesis: 'Hipótese investigada', evidence: 'Evidências observadas', result: 'Resultado', learning: 'Aprendizagem', nextDecision: 'Próxima decisão', minutes: 'Tempo dedicado (min)' },
  decisions: { title: 'Decisão', date: 'Data (AAAA-MM-DD)', hypothesis: 'Hipótese / fundamento', evidence: 'Evidência', result: 'Resultado esperado' },
  budget: { title: 'Alteração do aporte mensal', date: 'Vigência (AAAA-MM-DD)', amount: 'Novo limite mensal (€)', evidence: 'Justificativa / autorização' },
};
export const labels: Record<Collection, string> = { transactions: 'Finanças', production: 'Produção', milestones: 'Marcos', journal: 'Diário', decisions: 'Decisões', budget: 'Histórico do orçamento' };
export class DomainError extends Error { constructor(message: string, public status = 400) { super(message); } }
export function validate(collection: Collection, input: unknown): Entry['data'] {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DomainError('Dados inválidos.');
  const data = input as Entry['data'];
  if (Object.keys(data).some(key => !Object.prototype.hasOwnProperty.call(fields[collection], key))) throw new DomainError('Campo desconhecido.');
  for (const key of Object.keys(fields[collection])) {
    const value = data[key];
    if (['amount', 'quantity', 'minutes'].includes(key)) {
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1e9 || (key !== 'amount' && !Number.isInteger(value)) || (key === 'amount' && Math.abs(value * 100 - Math.round(value * 100)) > 1e-6)) throw new DomainError(`Número inválido: ${key}`);
    } else if (typeof value !== 'string' || value.length > 5000 || (!value.trim() && ['title', 'date'].includes(key))) throw new DomainError(`Texto inválido: ${key}`);
  }
  const date = new Date(`${data.date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(data.date)) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== data.date) throw new DomainError('Data inválida.');
  if (collection === 'transactions' && !['aporte', 'receita', 'despesa'].includes(String(data.kind))) throw new DomainError('Tipo financeiro inválido.');
  if (collection === 'milestones' && (!milestones.includes(String(data.title)) || !statuses.includes(String(data.status)) || (data.status === 'Concluído' && !String(data.evidence).trim()))) throw new DomainError('Marco inválido ou conclusão sem evidência.');
  if (collection === 'budget' && !String(data.evidence).trim()) throw new DomainError('A alteração exige justificativa.');
  return data;
}
export function indicators(entries: Entry[]) {
  const active = entries.filter(e => !e.deleted);
  const sum = (collection: Collection, key: string, kind?: string) => {
    const scale = key === 'amount' ? 100 : 1;
    return active.filter(e => e.collection === collection && (!kind || e.data.kind === kind)).reduce((n, e) => n + Math.round(Number(e.data[key]) * scale), 0) / scale;
  };
  return { income: sum('transactions', 'amount', 'receita'), expenses: sum('transactions', 'amount', 'despesa'), contributions: sum('transactions', 'amount', 'aporte'), cups: sum('production', 'quantity'), minutes: sum('production', 'minutes') + sum('journal', 'minutes') };
}
