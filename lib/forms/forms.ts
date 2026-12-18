/**
 * The site's forms: which fields each one sends and how a submission is described
 * in the notification email. Shared by the browser (components/forms) and the
 * server (app/api/forms), so it must stay free of server-only code.
 */
export const FORMS = {
  contact: { title: 'Contact form' },
  'partner-school': { title: 'Partner school form' },
  'how-to-win-guide': { title: 'How to Win guide request' },
  'pitch-upload': { title: 'Pitch video upload' },
  nomination: { title: 'Builder Scholars nomination' },
  'get-involved': { title: 'Get involved form' },
} as const

export type FormKind = keyof typeof FORMS
export const isFormKind = (k: unknown): k is FormKind => typeof k === 'string' && k in FORMS

/** The cookie the How to Win guide form sets, and the page it unlocks. */
export const GUIDE_COOKIE = 'bv_htw'
export const GUIDE_PATH = '/how-to-win'

/** Pitch videos: what we accept. */
export const VIDEO_MAX_BYTES = 5 * 1024 ** 3
export const VIDEO_TYPES = ['video/mp4', 'video/quicktime', 'video/x-m4v', 'video/webm', 'video/mpeg', 'video/3gpp', 'video/x-msvideo', 'video/avi', 'video/x-matroska']
