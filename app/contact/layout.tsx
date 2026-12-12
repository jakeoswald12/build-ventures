import { PanelShell } from '@/components/bv/PanelShell'

/** /contact is set as full-screen panels. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <PanelShell>{children}</PanelShell>
}
