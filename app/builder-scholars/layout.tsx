import { PanelShell } from '@/components/bv/PanelShell'

/** /builder-scholars is set as full-screen panels. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <PanelShell>{children}</PanelShell>
}
