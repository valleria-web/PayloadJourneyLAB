# HKI — Research References Card Integration

## 1. Mission

Refatorar a apresentação do catálogo de publicações do Payload Journey LAB, no endpoint `/papers`, para que **HKI — Research References & Contemporary Evidence** possua seu próprio card documental.

Atualmente, esse recurso é apresentado como um hiperlink isolado abaixo da descrição introdutória da página Papers.

Eliminar essa apresentação e integrar o recurso à coleção documental do HKI.

## 2. Card Specification

**Category:** HKI · Research Evidence & Bibliographical Repository

**Title:** HKI — Research References & Contemporary Evidence

**Subtitle:** Scientific, economic and institutional foundations of Human Knowledge Incorporation.

**Description:**

A continuously evolving collection of scientific research, economic proposals, institutional initiatives and contemporary evidence relevant to the HKI research program.

**Initiative:** Human Knowledge Incorporation (HKI)

**Editorial status:** Preserve the actual current review status.

**Document type:** Research References & Contemporary Evidence

**CTA:** Explore References

**Target endpoint:**

`/papers/hki/research-references`

**Canonical URL:**

https://www.payloadjourneylab.com/papers/hki/research-references

## 3. Placement & Visual Architecture

Integrar o novo card imediatamente após HKI-003, dentro da seção Human Knowledge Incorporation — HKI.

A sequência documental deverá ser:

- HKI-001 — The Philosophy.
- HKI-002 — The Society.
- HKI-003 — The Transition.
- HKI — Research References & Contemporary Evidence.

Reutilizar os componentes, tokens visuais, espaçamentos, tipografia, bordas, indicadores de estado editorial e padrões responsivos dos cards existentes.

O novo card deve possuir a mesma relevância visual dos demais, preservando sua classificação documental específica.

Não atribuir o identificador HKI-004 ao repositório de referências.

Não duplicar informações ou manter o hiperlink isolado atualmente localizado no início da página Papers.

## 4. Implementation Invariants

- Preservar todos os cards existentes.
- Preservar a arquitetura atual de publicações.
- Preservar o conteúdo e o endpoint do repositório de referências.
- Preservar os links contextuais existentes nos três papers.
- Não alterar os estados editoriais sem autorização.
- Não modificar a política de indexação.
- Não introduzir componentes redundantes caso exista um componente reutilizável.

## 5. Verification

Executar:

- Lint.
- Production build.
- Desktop and mobile rendering verification.
- Internal link validation.
- Navigation and publication catalog regression tests.

Confirmar que o botão Explore References conduz corretamente ao endpoint correspondente.

## 6. Delivery

Entregar um breve Implementation Report contendo:

- Files Modified.
- Before / After Comparison.
- Desktop and Mobile Screenshots.
- Validation Results.
- Git Diff Summary.

**Final status: Review Pending.**

Não realizar commit, push ou deployment sem autorização explícita.