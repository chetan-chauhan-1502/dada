import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { PrefsProvider } from "@/lib/prefs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import Dock from "@/components/Dock";

export const metadata: Metadata = {
  title: "श्री हनुमान चालीसा | Hanuman Chalisa",
  description: "Read, recite and listen to the Hanuman Chalisa in 10 scripts, with meanings and bhajans.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const fonts = [
  "Outfit:wght@400;500;600;700", "Instrument+Serif:ital@0;1", "Yatra+One", "Tiro+Devanagari+Hindi:ital@0;1", "Noto+Serif+Gujarati", "Noto+Serif+Bengali",
  "Noto+Serif+Gurmukhi", "Noto+Sans+Oriya", "Noto+Serif+Tamil", "Noto+Serif+Telugu", "Noto+Serif+Kannada", "Noto+Serif+Malayalam",
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {fonts.map((f) => <link key={f} rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${f}&display=swap`} />)}
      </head>
      <body>
        <PrefsProvider>
          <Header />
          {children}
          <Footer />
          <Dock />
          <Effects />
        </PrefsProvider>
      </body>
    </html>
  );
}
