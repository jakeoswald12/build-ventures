/**
 * Pages held back while the site is shared publicly (Dec 2026). They still load
 * from a direct link, but they are left out of the menu, footer and sitemap and
 * are marked noindex. To bring one back, take it out of this list.
 */
export const HIDDEN_PAGES = ['/thesis', '/team', '/bq'] as const

export const isHidden = (path: string) => HIDDEN_PAGES.some((h) => path === h || path.startsWith(`${h}/`))

/** Metadata for a hidden page: keep it out of search results. */
export const HIDDEN_ROBOTS = { index: false, follow: false } as const

/** The footer's Instagram feed stays off until posts are live. */
export const SHOW_INSTAGRAM_FEED = false
