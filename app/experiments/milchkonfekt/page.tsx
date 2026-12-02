import Image from 'next/image';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import Workspace from './workspace';
import styles from './styles.module.css';

export const metadata: Metadata = {
  title: 'Milchkonfekt · Real-World Experiments',
  description: 'One Woman. One AI. One Year. Um experimento empresarial documentado, de janeiro a dezembro de 2027.',
  alternates: { canonical: '/experiments/milchkonfekt' },
};
export default function Page() {
  return <><SiteHeader currentPath="/experiments/milchkonfekt" /><main className={styles.page} lang="pt">
    <section className={styles.hero}>
      <div><p className={styles.eyebrow}>Payload Journey LAB / Real-World Experiments</p><h1>One Woman.<br />One AI.<br /><em>One Year.</em></h1><p className={styles.subtitle}>Milchkonfekt · Business Experiment 2027</p><p>Uma ideia de negócio. Recursos limitados. Um ano para investigar, produzir, aprender e preservar as evidências.</p><a href="#experimento" className={styles.link}>Conheça o experimento</a><p className={styles.caption}>Janeiro–dezembro 2027 · Friedberg, Alemanha</p></div>
      <figure><Image src="/images/experiments/milchkonfekt/milchkonfekt-production-founder.png" alt="Representação da fundadora com avental Milchkonfekt, panela de cobre e porções do doce numa cozinha." width={864} height={1536} sizes="(max-width: 760px) 100vw, 45vw" priority /><figcaption>Representação visual criada com IA. Não constitui prova documental de produção realizada.</figcaption></figure>
    </section>
    <section id="experimento" className={styles.section}><p className={styles.eyebrow}>A pergunta experimental</p><h2>É possível construir um negócio rentável e progressivamente autônomo em um ano?</h2><div className={styles.columns}><p>A fundadora, de 44 anos, vive na Alemanha, estuda engenharia de software e traz experiência empresarial anterior. Com tempo e recursos limitados, investiga a construção de uma empresa de confeitaria até dezembro de 2027.</p><p>A rentabilidade é uma hipótese a testar. O experimento documenta decisões, produção e aprendizagem; cada avanço precisa de evidência. A Season 02 continua dedicada à compreensão do software, e este caso real complementa essa investigação.</p></div></section>
    <Workspace />
    <section className={styles.section}><h2>Dois sistemas. Responsabilidades claras.</h2><p>Este módulo registra o experimento no Payload Journey LAB. Produtos, ingredientes, estoque, pedidos, pagamentos e entregas pertencem ao sistema comercial Milchkonfekt, que permanece independente. Uma futura importação de dados agregados exigirá autorização explícita.</p><p className={styles.eyebrow}>Follow the Flow. Understand the Code. Preserve the Evidence.</p></section>
  </main><SiteFooter /></>;
}
