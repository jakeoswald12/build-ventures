import styles from './bv.module.css'

type Tone = 'bone' | 'ink' | 'paper'

/**
 * One chapter of a page: a ruled header line — (number) label … aside — then
 * the big headline, then whatever the chapter shows. `<em>` in a title is
 * drawn as outlined type.
 */
export function Section({
  id,
  n,
  label,
  aside,
  title,
  titleSide,
  lede,
  tone = 'bone',
  children,
}: {
  id?: string
  n?: string
  label: string
  aside?: React.ReactNode
  title?: React.ReactNode
  /** Something to set on the right, level with the bottom of the title. */
  titleSide?: React.ReactNode
  lede?: React.ReactNode
  tone?: Tone
  children?: React.ReactNode
}) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}${tone === 'ink' ? ' keep-dark' : ''}`}>
      <header className={styles.secHead} data-reveal>
        {n ? <span>({n})</span> : null}
        <span>{label}</span>
        <span className={styles.secRule} aria-hidden="true" />
        {aside ? <span>{aside}</span> : null}
      </header>
      {title && titleSide ? (
        <div className={styles.secTitleRow}>
          <h2 className={styles.secTitle} data-reveal>
            {title}
          </h2>
          <div className={styles.secTitleSide} data-reveal>
            {titleSide}
          </div>
        </div>
      ) : title ? (
        <h2 className={styles.secTitle} data-reveal>
          {title}
        </h2>
      ) : null}
      {lede ? (
        <p className={styles.secLede} data-reveal>
          {lede}
        </p>
      ) : null}
      {children}
    </section>
  )
}

/** A page's opening: a giant word, a label line and a short lede. */
export function PageHero({ label, title, lede, meta }: { label: string; title: React.ReactNode; lede?: React.ReactNode; meta?: string[] }) {
  return (
    <header className={styles.pageHero} id="top">
      <div className={styles.pageHeroTop}>
        <span>{label}</span>
        {meta ? (
          <span className={styles.pageMeta}>
            {meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </span>
        ) : null}
      </div>
      <h1 className={styles.pageTitle}>{title}</h1>
      {lede ? <p className={styles.pageLede}>{lede}</p> : null}
    </header>
  )
}
