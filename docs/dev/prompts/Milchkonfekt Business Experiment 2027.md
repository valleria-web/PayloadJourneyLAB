# ASTRA — Implementation Mission
## Payload Journey LAB · Milchkonfekt Business Experiment 2027

**Mission:** Implementar o módulo fundacional do experimento empresarial Milchkonfekt dentro da codebase existente do Payload Journey LAB.

**Princípio central:** Follow the Flow. Understand the Code. Preserve the Evidence.

### 1. Contexto

O Payload Journey LAB é um projeto de engenharia de software desenvolvido com Next.js e React.

Estamos iniciando uma nova linha editorial denominada **Real-World Experiments**, dedicada à investigação de sistemas e processos reais com assistência de inteligência artificial.

O primeiro experimento será:

**One Woman. One AI. One Year.**

Milchkonfekt — Business Experiment 2027.

O objetivo é investigar se uma empreendedora de 44 anos, estudante de engenharia de software, com experiência empresarial anterior, vivendo na Alemanha e dispondo de recursos e tempo limitados, consegue construir uma empresa de confeitaria rentável e progressivamente autônoma até dezembro de 2027.

Não apresentar a rentabilidade futura como fato comprovado. Trata-se de uma hipótese experimental.

### 2. Inspeção obrigatória da codebase

Antes de implementar:

1. Identificar a estrutura atual do Next.js, App Router, componentes, estilos e convenções.
2. Verificar a arquitetura das páginas existentes e o sistema de navegação.
3. Identificar as tecnologias de testes e validação disponíveis.
4. Verificar o mecanismo atual de persistência, caso exista.
5. Identificar como a Season 02 está organizada.
6. Propor a localização do novo módulo respeitando as convenções existentes.

Não modificar a Season 02, os sistemas de rastreamento ou outras funcionalidades sem necessidade.

Não criar um segundo projeto Next.js.

### 3. Página principal

Criar uma rota seguindo as convenções existentes, preferencialmente:

`/experiments/milchkonfekt`

A página deverá apresentar:

- Identidade fundacional do experimento.
- Contexto e experiência anterior da fundadora.
- Missão e pergunta experimental.
- Horizonte janeiro–dezembro de 2027.
- Restrições financeiras e operacionais.
- Simulação econômica inicial.
- Roadmap de estados e marcos.
- Registros financeiros.
- Diário experimental.
- Registros de produção e aprendizagem.
- Evidências e decisões.
- Indicadores de progresso.

A interface deverá ser responsiva, elegante, acessível e coerente com a identidade visual do Payload Journey LAB.

Utilizar azul e branco como cores estruturais, com detalhes dourados e castanhos inspirados no Milchkonfekt.

### 4. Imagem fundacional

O usuário disponibilizará uma imagem de referência mostrando a fundadora preparando Milchkonfekt numa cozinha, utilizando avental branco com a identidade da marca, panela de cobre e porções do doce.

**Não gerar nem substituir essa imagem por IA.**

Criar ou sugerir uma pasta apropriada para os assets, preferencialmente:

`public/images/experiments/milchkonfekt/`

Sugerir o nome:

`milchkonfekt-production-founder.png`

Aguardar a disponibilização do arquivo, se necessário.

Integrar a imagem na apresentação fundacional com Next.js Image, respeitando proporção, responsividade e otimização.

A imagem é uma representação visual criada com IA e não deve ser apresentada como prova documental de uma produção efetivamente realizada.

### 5. Condições financeiras iniciais

Registrar como configuração fundacional:

- Renda mensal de referência: €400.
- Aporte mensal autorizado ao experimento: €50.
- Percentual da renda destinado ao experimento: 12,5%.
- Despesas domésticas básicas cobertas externamente e excluídas do orçamento empresarial.
- Prazo experimental: janeiro a dezembro de 2027.
- Mercado inicial: Friedberg e arredores, Alemanha.

O limite de €50 representa o aporte mensal inicial, não uma autorização automática para despesas extraordinárias.

Alterações futuras nesse limite deverão ser registradas historicamente.

### 6. Hipótese econômica inicial

Criar um cenário de simulação:

- 15 lotes de produção.
- 3 copinhos por lote.
- 45 copinhos estimados.
- Preço hipotético de €5,90 por copinho.
- Faturamento potencial: €265,50.
- Custo hipotético inicial de ingredientes: €50.
- Diferença preliminar: €215,50.

Apresentar explicitamente que essa diferença **não é lucro líquido**.

Os valores dependem de confirmação dos custos reais e da venda efetiva de toda a produção.

Não incluir automaticamente embalagens, energia, remuneração do trabalho, transporte ou tributos como custos já contabilizados.

Permitir que os cenários sejam recalculados quando surgirem evidências reais.

### 7. Persistência local em arquivos reais

Implementar persistência no ambiente Node.js local.

Não utilizar `localStorage` como fonte de verdade.

Não depender de armazenamento temporário do navegador.

Criar uma camada de armazenamento isolada, com arquivos JSON persistentes e estrutura documentada.

Organização sugerida:

`documents/experiments/milchkonfekt/`

Arquivos ou coleções sugeridos:

- `experiment.json`
- `transactions.json`
- `production.json`
- `milestones.json`
- `journal.json`
- `decisions.json`
- `events.json`

Adaptar os nomes conforme a arquitetura existente.

Os arquivos devem ser legíveis, exportáveis e recuperáveis independentemente da interface React.

### 8. CRUD

A interface deverá permitir:

**Create:** adicionar novos registros.

**Read:** recuperar e apresentar os registros existentes.

**Update:** corrigir registros, preservando a informação anterior no histórico.

**Delete:** realizar exclusão lógica, sem apagar definitivamente o registro histórico.

Utilizar Route Handlers do Next.js para a comunicação HTTP entre frontend e backend.

Métodos previstos:

- `GET`
- `POST`
- `PATCH`
- `DELETE`

Separar as responsabilidades:

React UI → Fetch API → Next.js Route Handler → Application Service → Storage Adapter → Node.js File System API → OS File System.

O frontend não deverá escrever diretamente nos arquivos do computador.

### 9. Integridade e histórico

Implementar:

- IDs estáveis.
- Datas ISO 8601 com timezone.
- Validação de payloads.
- Registro de criação e alteração.
- Motivo das correções quando aplicável.
- Exclusão lógica.
- Histórico append-only.
- Escrita atômica.
- Tratamento de erros.
- Proteção contra gravações concorrentes.
- Mecanismo de backup e recuperação.

Distinguir configuração fundacional, fatos observados, estimativas, hipóteses e decisões.

O histórico não deverá ser reescrito para acomodar decisões posteriores.

Por exemplo, se o limite de €50 for alterado no futuro, preservar o valor original, a data da mudança, o novo valor e a justificativa.

### 10. Segurança e publicação

O modo de edição será destinado ao ambiente local autorizado.

Não expor endpoints de escrita sem autenticação numa publicação pública.

Não assumir que a Vercel oferece armazenamento local persistente.

Separar dados privados dos dados aprovados para publicação.

Não publicar automaticamente registros financeiros detalhados, informações familiares ou dados pessoais de participantes de degustações.

A versão pública deverá ser somente leitura, salvo implementação futura de autenticação e persistência apropriada.

### 11. Roadmap

Representar visualmente os seguintes marcos:

1. Fundação do experimento.
2. Regularização e autorização aplicável.
3. Produção e padronização.
4. Degustação e validação inicial.
5. Primeira venda comercial.
6. Rentabilidade recorrente comprovada.
7. Autonomia operacional avaliada.

Cada marco deverá possuir estados:

- Não iniciado.
- Em andamento.
- Concluído.
- Bloqueado.

Utilizar círculos conectados por linhas, com representação visual das transições.

Não considerar uma etapa concluída apenas porque a interface foi atualizada; registrar a evidência correspondente.

### 12. Diário experimental

Permitir registros datados contendo:

- Acontecimento.
- Hipótese investigada.
- Evidências observadas.
- Resultado.
- Aprendizagem.
- Próxima decisão.
- Tempo dedicado, quando aplicável.

Permitir consultar registros anteriores e acompanhar a evolução mensal.

### 13. Separação de sistemas

O módulo experimental pertence ao Payload Journey LAB.

O sistema comercial Milchkonfekt permanece independente e responsável por produtos, ingredientes, estoque, pedidos, pagamentos e entregas.

Não modificar a aplicação comercial nesta missão.

Não criar integração automática entre os dois sistemas nesta primeira versão.

Preparar apenas uma fronteira arquitetural que permita futura importação de dados agregados, com autorização explícita.

### 14. Integração editorial

Criar uma identidade interna para:

**Real-World Experiments**

E, dentro dela:

**Milchkonfekt — One Woman. One AI. One Year.**

Preservar a identidade principal do Payload Journey LAB.

Não alterar automaticamente a descrição pública do canal, a homepage ou a navegação principal sem apresentar a proposta.

A Season 02 permanece como linha editorial especializada em compreender o funcionamento do software.

O experimento Milchkonfekt será um caso real complementar.

### 15. Critérios de aceitação

A implementação deverá demonstrar:

1. A página carrega corretamente no ambiente local.
2. Os dados fundacionais são recuperados de arquivos persistentes.
3. Um registro pode ser criado pela interface.
4. O registro permanece após reiniciar o navegador e o servidor.
5. Uma alteração preserva a versão anterior no histórico.
6. Uma exclusão lógica não elimina a evidência histórica.
7. Os indicadores são recalculados a partir dos registros.
8. A interface não apresenta estimativas como resultados comprovados.
9. Os endpoints de escrita não ficam publicamente expostos.
10. Os testes, lint e build passam conforme a configuração do projeto.
11. As funcionalidades existentes permanecem operacionais.
12. Existe documentação clara de backup, restauração e localização dos arquivos.

### 16. Entrega

Antes de implementar, apresentar um resumo da arquitetura encontrada e o plano de alterações.

Depois da implementação, entregar:

- Lista de arquivos criados e modificados.
- Estrutura de persistência.
- Contratos HTTP.
- Esquemas de dados.
- Testes executados.
- Limitações conhecidas.
- Instruções para execução local.
- Instruções para adicionar a imagem fundacional.
- Procedimento de backup e recuperação.

Não declarar funcionalidades como implementadas sem verificação.

**Objetivo final:** um experimento documentado, persistente, auditável e tecnicamente compreensível, construído dentro do Payload Journey LAB sem comprometer os sistemas existentes.

**Follow the Flow. Understand the Code. Preserve the Evidence.

Imagens disponiveis no file: C:\Users\VdSR2\Desktop\PJLAB\CODE v2\docs\dev\img