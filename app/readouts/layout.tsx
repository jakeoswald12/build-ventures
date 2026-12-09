import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Readout",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

const THEME = `try{if(localStorage.getItem('readout-theme')==='dark')document.documentElement.classList.add('readout-dark')}catch(e){}`;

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
