import { PanelShell } from "@/components/bv/PanelShell";

// The home page carries its own Swiss Ink footer, so it skips the shared marketing Footer. It is set as full-screen panels.
export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PanelShell>{children}</PanelShell>;
}
