import { SnapPager } from './SnapPager'

/**
 * Full-screen panels that glide into place (the gull.life treatment): every
 * chapter of the page inside is a panel. The look comes from [data-v2]
 * (globals.css and bv.module.css); SnapPager adds keyboard paging.
 */
export function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div data-v2="">
      <SnapPager />
      {children}
    </div>
  )
}
