import { PanelShell } from '@/components/bv/PanelShell'

/** /how-to-win is set as full-screen panels, like /pitch. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <PanelShell>{children}</PanelShell>
}
