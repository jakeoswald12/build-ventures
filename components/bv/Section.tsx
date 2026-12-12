import styles from './bv.module.css'

type Tone = 'bone' | 'ink' | 'paper' | 'signal'

/**
 * One chapter of a page: a ruled header line — (number) label, then a rule — then
 * the big headline, then whatever the chapter shows. `<em>` in a title is
 * drawn as outlined type.
 */
export function Section({
  id,
  n,
  label,
  title,
  titleSide,
  lede,
  tone = 'bone',
  panel,
  children,
}: {
  id?: string
  n?: string
  label: string
  /** No longer shown (eyebrows were removed site-wide); kept so callers compile. */
  aside?: React.ReactNode
  title?: React.ReactNode
  /** Something to set on the right, level with the bottom of the title. */
  titleSide?: React.ReactNode
  lede?: React.ReactNode
  tone?: Tone
  /**
   * Full-screen panel (the /home2 layout): no ruled header line, and the
   * chapter is sized to one screen ('fit') or allowed to run long ('free').
   */
  panel?: 'fit' | 'free'
  children?: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-label={panel ? label : undefined}
      data-panel={panel}
      className={`${styles.section} ${styles[tone]}${panel ? ` ${styles.panel}` : ''}${tone === 'ink' ? ' keep-dark' : ''}`}
    >
      {panel ? null : (
        <header className={styles.secHead} data-reveal>
          {n ? <span>({n})</span> : null}
          <span>{label}</span>
          <span className={styles.secRule} aria-hidden="true" />
        </header>
      )}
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
export function PageHero({ title, lede, children, oneLine }: { label?: string; title: React.ReactNode; lede?: React.ReactNode; meta?: string[]; children?: React.ReactNode; oneLine?: boolean }) {
  return (
    <header className={styles.pageHero} id="top">
      <h1 className={oneLine ? `${styles.pageTitle} ${styles.pageTitleOne}` : styles.pageTitle}>{title}</h1>
      {lede ? <p className={styles.pageLede}>{lede}</p> : null}
      {children}
    </header>
  )
}
