# Milchkonfekt: implementação local

## Arquitetura e escopo

O projeto existente usa Next.js 14 App Router, React 18, TypeScript e Tailwind, páginas compostas com SiteHeader/SiteFooter e scripts Node de verificação. Não havia camada de persistência. Season 02 está documentada em `docs/PJLAB TEMPORADA 2/`; permanece intacta, assim como homepage, navegação principal e rastreamento.

Rota: `/experiments/milchkonfekt`. Fluxo: React → Fetch → Route Handler Node → serviço de aplicação → adaptador de arquivos → filesystem. O módulo comercial não é acessado. Importações futuras devem passar por um serviço separado, validar agregados e exigir autorização explícita; não existe importador automático nesta versão.

## Execução local (PowerShell)

```powershell
$env:MILCHKONFEKT_LOCAL = '1'
$env:MILCHKONFEKT_TOKEN = [guid]::NewGuid().ToString() + [guid]::NewGuid().ToString()
# Copie este valor para o campo Token local; não o publique:
$env:MILCHKONFEKT_TOKEN
npm.cmd run dev -- --hostname 127.0.0.1
```

Abra `http://127.0.0.1:3000/experiments/milchkonfekt`. O token fica apenas na memória React até fechar o caderno/recarregar a página; não há localStorage. Reiniciar o servidor não apaga registros. O token precisa ter pelo menos 24 caracteres. Use binding loopback, não exponha o servidor de desenvolvimento por proxy/túnel.

Em produção todas as operações da API, inclusive leituras privadas, retornam 403, mesmo com token. A página pública usa conteúdo editorial explicitamente incluído no código, sem ler os registros privados. Não existe publicação automática ou botão de aprovação de registros. Não implantar esta persistência na Vercel. O armazenamento é para um filesystem Node local, não para múltiplas máquinas ou rede compartilhada.

## Persistência e esquemas

Diretório: `documents/experiments/milchkonfekt/`.

- `experiment.json`: configuração fundacional imutável pela API; renda 400, aporte 50, mercado, período, exclusão de despesas domésticas e cenário inicial.
- `events/000000000001-<uuid>.json`: um evento JSON por transação, fonte de verdade. Nenhum evento existente é regravado. Coleções são projeções desse histórico, evitando transações entre vários arquivos mutáveis.
- `backups/<uuid>.json`: configuração e todos os eventos **anteriores** à gravação correspondente.
- `.write-lock`: exclusão mútua entre processos por criação exclusiva de arquivo.
- `*.tmp`: arquivos intermediários não publicados; leitura ignora arquivos temporários.

Eventos: `{id, at, reason, before, after}`. Registros: `{id, collection, revision, createdAt, updatedAt, deleted, data}`. IDs UUID; timestamps de auditoria ISO 8601 em UTC (`Z`). `date` é uma data civil de observação/vigência (`AAAA-MM-DD`), não um instante. Atualização exige a revisão atual; a anterior fica em `before`. DELETE marca `deleted: true`; indicadores ignoram registros excluídos. Os arquivos de runtime estão no `.gitignore`; nunca adicionar esses arquivos ao Git ou ao diretório público.

Campos de `data` (todos presentes; textos descritivos podem estar vazios, salvo restrições):

| Coleção | Campos |
| --- | --- |
| transactions | title, date, kind (aporte/receita/despesa), amount, evidence |
| production | title, date, quantity, minutes, learning, evidence |
| milestones | title (um dos sete marcos), date, status, evidence |
| journal | title, date, hypothesis, evidence, result, learning, nextDecision, minutes |
| decisions | title, date, hypothesis, evidence, result |
| budget | title, date (vigência), amount (limite mensal), evidence (justificativa obrigatória) |

Valores numéricos finitos e não negativos; valores monetários até duas casas, quantidades/minutos inteiros. Textos limitados a 5.000 caracteres. Campos desconhecidos rejeitados. Conclusão de marco exige evidência; apenas um registro ativo por marco. Alterações e exclusões exigem motivo. O limite vigente considera a última data de vigência não futura; empate usa a atualização mais recente. O aporte original nunca muda.

Fatos registrados, hipóteses e resultados esperados têm campos separados. O simulador é temporário, explicitamente hipotético; para preservar um cenário revisado, registre premissas no diário/decisões. O saldo de caixa registrado não é lucro. Nenhuma estimativa é marcada como resultado comprovado. A evidência é texto/referência, não upload de anexos nem verificação independente de autenticidade.

## Contrato HTTP

Endpoint único: `/api/experiments/milchkonfekt`. Header `Authorization: Bearer <token>`. JSON para mutações, mesma origem e host loopback. Respostas `Cache-Control: no-store`.

| Método | Corpo | Resultado |
| --- | --- | --- |
| GET | — | 200 `{experiment, entries, events, indicators}` |
| POST | `{collection, data}` | 201 registro criado |
| PATCH | `{collection, id, revision, reason, data}` | 200 registro atualizado; `data` completo |
| DELETE | `{collection, id, revision, reason}` | 200 registro logicamente excluído |

Erros: 400 validação/JSON, 403 acesso, 404 registro, 409 revisão desatualizada/marco duplicado/lock, 413 payload maior que 64 KB, 415 Content-Type, 500 filesystem. Não reenviar automaticamente uma gravação com resposta incerta: recarregue e verifique antes de repetir. Não há idempotency key nesta versão.

## Backup e recuperação

1. Pare o servidor antes de copiar/restaurar. Copie o diretório inteiro para armazenamento privado externo para um backup completo (inclui o último evento). Backups automáticos são locais e não protegem contra perda do disco; cada um representa o estado antes da gravação.
2. Para recuperação de um backup automático, use `node scripts/restore-milchkonfekt.cjs CAMINHO_BACKUP.json NOVO_DIRETORIO`. O destino deve ser inexistente; o script nunca sobrescreve os dados originais. Inspecione os JSON recuperados.
3. Com servidor parado, preserve o diretório original com outro nome e coloque o diretório recuperado em `documents/experiments/milchkonfekt/`. Reinicie, abra o caderno e confira histórico/indicadores. O último evento posterior ao backup não estará nessa recuperação.
4. Após crash, um `.write-lock` pode permanecer. Confirme que **todos** os processos escritores pararam e faça uma cópia de segurança antes de remover somente esse arquivo. Arquivos `.tmp` podem ser preservados para diagnóstico; nunca renomeá-los automaticamente para eventos.
5. Corrupção JSON falha de forma explícita, sem reset silencioso. Preserve evidências e recupere de uma cópia íntegra. Escrita usa arquivo temporário, `fsync` e rename no mesmo diretório; durabilidade contra falha física depende do filesystem. Histórico é append-only pela aplicação, não uma garantia contra edição manual ou administrador malicioso.

A exportação na UI inclui registros privados e histórico; proteja esse arquivo. Para restaurar uma exportação use um novo JSON `{experiment: export.experiment, events: export.events}` como entrada do mesmo script. A recuperação não altera IDs, timestamps nem revisões.

## Imagem e apresentação

Imagem fornecida: `docs/dev/img/valeria-milchkonfekt-production.png`, copiada para `public/images/experiments/milchkonfekt/milchkonfekt-production-founder.png`. Integrada com Next Image, dimensões 864 × 1536, tamanhos responsivos, texto alternativo e aviso de representação criada com IA. Não foi gerada ou substituída uma imagem. Para trocar o arquivo, mantenha o caminho e atualize dimensões/alt na página se necessário.

Azul/branco, detalhes dourados/castanhos, estilos CSS isolados. Roadmap usa círculos conectados e estados textuais; modo público não inventa estados publicados. Navegação global mantida; proposta futura: link editorial “Real-World Experiments” após aprovação.

## Arquivos e validação

Criados: `app/experiments/milchkonfekt/{page.tsx,workspace.tsx,styles.module.css}`, `app/api/experiments/milchkonfekt/route.ts`, `lib/experiments/milchkonfekt/{model.ts,storage.ts,service.ts,access.ts}`, configuração JSON, imagem pública, `scripts/verify-milchkonfekt.cjs`, `scripts/restore-milchkonfekt.cjs` e este documento. Modificados: `.gitignore`, `package.json` e os allowlists de `scripts/verify-{homepage,navigation-discovery,refactor-v3,cycle-closure}.mjs` para reconhecer o módulo. O guard de fronteiras cliente continua restrito a arquivos explicitamente aprovados; o scanner editorial distingue a política Node de acesso loopback de conteúdo público.

`npm.cmd run verify:milchkonfekt` testa em diretório temporário: persistência em novo processo, histórico imutável, correção, exclusão, indicadores, backups, concorrência, validação e bloqueio de acesso público. `npm.cmd run lint`, `npm.cmd run build` e scripts `verify:*` existentes validam integração. Verificação visual interativa depende de navegador disponível; não confundir testes de serviço/HTTP com automação de cliques.

Limitações: armazenamento/histórico crescem integralmente e são lidos em memória; indicado para o experimento local de pequeno volume. Sem autenticação multiusuário, integração comercial, upload documental ou verificação contábil. Token local é uma barreira adicional, não autorização para hospedar o servidor dev publicamente.

### Resultados de verificação

- TypeScript, lint e build: aprovados.
- Teste dedicado: aprovado, incluindo recuperação em novo processo, restore em diretório novo e autenticação com normalização de host Next.js.
- HTTP local: página 200; GET autorizado recupera a configuração; sem token 403; JSON malformado 400; origem externa 403.
- Verificadores existentes aprovados: homepage, navigation-discovery, ai-readiness, ai-welcome, cases-evidence, lab-definitions, lab, learn, method-practice, public-information-architecture, foundation, documentation e root-readme.
- `verify:refactor-v3` e `verify:cycle-closure` têm um guard que exige `.tmp` vazio. Há artefatos anteriores ao trabalho (screenshots `comece-aqui-*`, `report-chrome`, `verify-start-section.cjs`), preservados. Os allowlists foram atualizados, mas os agregadores não são declarados aprovados.
- Nenhuma automação de cliques nem inspeção visual em navegador foi executada. Testes de serviço comprovam CRUD/persistência; HTTP comprova carregamento e autorização. O teste manual de criação pela UI permanece uma verificação recomendada.
