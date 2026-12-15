import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Readout",
  referrer: "no-referrer",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

const THEME = `var t;try{t=localStorage.getItem('readout-theme')}catch(e){}if(t!=='light')document.documentElement.classList.add('readout-dark')`;

export default function ReadoutsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: THEME }} />
      {children}
    </>
  );
}
