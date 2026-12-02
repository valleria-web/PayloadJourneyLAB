'use client';
import { useState, type FormEvent } from 'react';
import { collections, fields, labels, milestones, statuses, indicators, type Collection, type Entry, type Event, type Foundation } from '@/lib/experiments/milchkonfekt/model';
import styles from './styles.module.css';

const euro = (value: number) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value);
type Snapshot = { experiment: Foundation; entries: Entry[]; events: Event[] };
const initialScenario = { batches: 15, cupsPerBatch: 3, price: 5.9, ingredients: 50 };
const scenarioLabels = { batches: 'Lotes', cupsPerBatch: 'Copinhos por lote', price: 'Preço por copinho (€)', ingredients: 'Ingredientes (€)' };
function blank(collection: Collection): Entry['data'] {
  return Object.fromEntries(Object.keys(fields[collection]).map(key => [key, ['amount', 'quantity', 'minutes'].includes(key) ? 0 : key === 'date' ? new Date().toLocaleDateString('sv-SE') : key === 'status' ? statuses[0] : key === 'title' && collection === 'milestones' ? milestones[0] : key === 'kind' ? 'despesa' : '']));
}
export default function Workspace() {
  const [token, setToken] = useState('');
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [scenario, setScenario] = useState(initialScenario);
  const [collection, setCollection] = useState<Collection>('journal');
  const [data, setData] = useState<Entry['data']>(blank('journal'));
  const [editing, setEditing] = useState<Entry | null>(null);
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [month, setMonth] = useState('');
  const [pendingDelete, setPendingDelete] = useState<Entry | null>(null);
  async function api(method = 'GET', body?: unknown) {
    const response = await fetch('/api/experiments/milchkonfekt', { method, cache: 'no-store', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, ...(body ? { body: JSON.stringify(body) } : {}) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Falha na requisição.');
    return result;
  }
  async function load(event?: FormEvent) {
    event?.preventDefault(); setBusy(true); setMessage('');
    try { const next = await api(); setSnapshot(next); setScenario(next.experiment.scenario); setMessage('Registros persistentes carregados.'); } catch (error) { setMessage((error as Error).message); } finally { setBusy(false); }
  }
  function reset(next = collection) { setCollection(next); setData(blank(next)); setEditing(null); setPendingDelete(null); setReason(''); }
  async function save(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      await api(pendingDelete ? 'DELETE' : editing ? 'PATCH' : 'POST', { collection, data, id: (pendingDelete ?? editing)?.id, revision: (pendingDelete ?? editing)?.revision, reason });
      setSnapshot(await api()); reset(); setMessage('Registro salvo. Histórico preservado.');
    } catch (error) { setMessage((error as Error).message); } finally { setBusy(false); }
  }
  const active = snapshot?.entries.filter(e => !e.deleted) ?? [];
  const totals = indicators(active);
  const budget = active.filter(e => e.collection === 'budget' && String(e.data.date) <= new Date().toLocaleDateString('sv-SE')).sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)) || b.updatedAt.localeCompare(a.updatedAt))[0];
  const cups = scenario.batches * scenario.cupsPerBatch;
  const revenue = Math.round(cups * scenario.price * 100) / 100;
  return <>
    <section className={styles.section}><p className={styles.eyebrow}>Hipótese econômica · cenário editável</p><h2>Antes dos resultados, as premissas.</h2><div className={styles.grid}>{Object.entries(scenarioLabels).map(([key, label]) => <label key={key}>{label}<input type="number" min="0" max="1000000" step={key === 'batches' || key === 'cupsPerBatch' ? '1' : '0.01'} value={scenario[key as keyof typeof scenario]} onChange={event => { const value = Number(event.target.value); if (Number.isFinite(value) && value >= 0 && value <= 1e6 && (!['batches', 'cupsPerBatch'].includes(key) || Number.isInteger(value))) setScenario({ ...scenario, [key]: value }); }} /></label>)}</div><div className={styles.metrics}><div><span>Produção estimada</span><strong>{cups} copinhos</strong></div><div><span>Faturamento potencial</span><strong>{euro(revenue)}</strong></div><div><span>Diferença preliminar</span><strong>{euro(revenue - scenario.ingredients)}</strong></div></div><p className={styles.notice}><strong>Esta diferença não é lucro líquido.</strong> Depende dos custos reais e da venda de toda a produção. Embalagens, energia, trabalho, transporte e tributos não estão contabilizados. Alterações aqui são simulações temporárias; registre as premissas e evidências no diário para preservá-las.</p></section>
    <section className={styles.section}><p className={styles.eyebrow}>Roadmap de evidências</p><h2>O progresso precisa ser demonstrado.</h2><ol className={styles.roadmap}>{milestones.map(title => { const entry = active.find(e => e.collection === 'milestones' && e.data.title === title); return <li key={title} data-complete={entry?.data.status === 'Concluído'}><span className={styles.dot} /><div><h3>{title}</h3><p>{entry ? entry.data.status : snapshot ? 'Não iniciado' : 'Sem estado publicado'}</p>{entry?.data.evidence && <p className={styles.evidence}>{entry.data.evidence}</p>}</div></li>; })}</ol><p>Uma mudança de estado não comprova um resultado. A conclusão exige uma evidência registrada.</p></section>
    <section className={styles.section}><p className={styles.eyebrow}>Caderno do experimento</p><h2>{snapshot ? 'Ambiente local autorizado' : 'Registros privados, evidências preservadas.'}</h2>{!snapshot ? <><p>A apresentação pública é somente leitura. Finanças detalhadas, diário e dados de participantes não são publicados. No servidor local autorizado, use seu token para abrir o caderno.</p><form onSubmit={load} className={styles.unlock}><label>Token local<input type="password" autoComplete="off" value={token} onChange={e => setToken(e.target.value)} required /></label><button disabled={busy} type="submit">Abrir caderno</button></form></> : <>
      <div className={styles.actions}><button onClick={() => void load()} disabled={busy}>Recarregar arquivos</button><button onClick={() => { setSnapshot(null); setToken(''); reset(); setMessage('Caderno fechado.'); }}>Fechar caderno</button><button onClick={() => { const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'milchkonfekt-export-private.json'; a.click(); URL.revokeObjectURL(url); }}>Exportar dados privados</button></div>
      <h3>Configuração fundacional · {snapshot.experiment.period}</h3><p>Renda de referência: {euro(snapshot.experiment.monthlyIncome)}. Aporte mensal inicial: {euro(snapshot.experiment.monthlyContribution)} ({snapshot.experiment.monthlyContribution / snapshot.experiment.monthlyIncome * 100}% da renda). Mercado: {snapshot.experiment.market}.</p><p>{snapshot.experiment.household} O aporte não autoriza despesas extraordinárias.</p><p><strong>Limite mensal vigente: {euro(Number(budget?.data.amount ?? snapshot.experiment.monthlyContribution))}.</strong> Alterações ficam no histórico; o valor fundacional é preservado.</p>
      <div className={styles.metrics}><div><span>Receita registrada</span><strong>{euro(totals.income)}</strong></div><div><span>Despesa registrada</span><strong>{euro(totals.expenses)}</strong></div><div><span>Aportes registrados</span><strong>{euro(totals.contributions)}</strong></div><div><span>Saldo dos registros</span><strong>{euro(totals.income + totals.contributions - totals.expenses)}</strong></div><div><span>Produção registrada</span><strong>{totals.cups} copinhos</strong></div><div><span>Tempo registrado</span><strong>{totals.minutes} min</strong></div></div><p>Indicadores calculados dos registros ativos, sem afirmar completude dos custos ou rentabilidade comprovada.</p>
      <label>Coleção<select value={collection} onChange={e => reset(e.target.value as Collection)}>{collections.map(c => <option key={c} value={c}>{labels[c]}</option>)}</select></label>
      <form onSubmit={save} className={styles.editor}><h3>{pendingDelete ? 'Excluir logicamente' : editing ? 'Corrigir registro' : 'Novo registro'} · {labels[collection]}</h3>{pendingDelete ? <p>Excluir “{pendingDelete.data.title}” dos registros ativos? Todas as versões permanecem no histórico.</p> : <div className={styles.grid}>{Object.entries(fields[collection]).map(([key, label]) => <label key={key}>{label}{(key === 'status' || key === 'kind' || (key === 'title' && collection === 'milestones')) ? <select value={data[key]} onChange={e => setData({ ...data, [key]: e.target.value })}>{(key === 'status' ? statuses : key === 'kind' ? ['aporte', 'receita', 'despesa'] : milestones).map(value => <option key={value}>{value}</option>)}</select> : ['amount', 'quantity', 'minutes'].includes(key) ? <input type="number" required min="0" step={key === 'amount' ? '.01' : '1'} value={data[key]} onChange={e => setData({ ...data, [key]: Number(e.target.value) })} /> : key === 'date' ? <input type="date" required value={data[key]} onChange={e => setData({ ...data, [key]: e.target.value })} /> : <textarea rows={key === 'title' ? 1 : 3} required={key === 'title' || (key === 'evidence' && (collection === 'budget' || data.status === 'Concluído'))} maxLength={5000} value={data[key]} onChange={e => setData({ ...data, [key]: e.target.value })} />}</label>)}</div>}{(editing || pendingDelete) && <label>Motivo da alteração<textarea required maxLength={5000} value={reason} onChange={e => setReason(e.target.value)} /></label>}<div className={styles.actions}><button type="submit" disabled={busy}>{busy ? 'Salvando…' : pendingDelete ? 'Confirmar exclusão lógica' : 'Salvar registro'}</button><button type="button" onClick={() => reset()}>Cancelar / limpar</button></div></form>
      <label>Consultar mês<input type="month" value={month} onChange={e => setMonth(e.target.value)} /></label><button onClick={() => setMonth('')}>Todos os meses</button>
      <div className={styles.records}>{active.filter(e => e.collection === collection && String(e.data.date).startsWith(month)).length === 0 && <p>Nenhum registro neste período.</p>}{active.filter(e => e.collection === collection && String(e.data.date).startsWith(month)).sort((a, b) => String(b.data.date).localeCompare(String(a.data.date))).map(entry => <article key={entry.id}><h3>{entry.data.title}</h3><p>{entry.data.date} · revisão {entry.revision}</p><dl>{Object.entries(entry.data).filter(([key]) => !['title', 'date'].includes(key)).map(([key, value]) => <div key={key}><dt>{fields[collection][key]}</dt><dd>{String(value) || 'Não informado'}</dd></div>)}</dl><div className={styles.actions}><button onClick={() => { setEditing(entry); setPendingDelete(null); setData(entry.data); setReason(''); }}>Corrigir</button><button onClick={() => { setPendingDelete(entry); setEditing(null); setReason(''); }}>Excluir</button></div></article>)}</div>
      <details><summary>Histórico completo · {snapshot.events.length} eventos (inclui exclusões)</summary>{snapshot.events.map(event => <article key={event.id}><p>{event.at} · {event.reason} · {event.after.deleted ? 'Exclusão lógica' : `Revisão ${event.after.revision}`}</p><pre>{JSON.stringify({ before: event.before, after: event.after }, null, 2)}</pre></article>)}</details>
    </>}<p role="status" aria-live="polite">{message}</p></section>
  </>;
}
