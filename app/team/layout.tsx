import { PanelShell } from '@/components/bv/PanelShell'

/** /team is set as full-screen panels. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <PanelShell>{children}</PanelShell>
}
