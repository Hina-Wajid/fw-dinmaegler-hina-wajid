import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import SiteHeader from "@/components/layout/site-header"
import SiteFooter from "@/components/layout/site-footer"

import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Din Mægler",
  description: "Din Mægler er din bolig butik i lokalområdet.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="da"
      className={`${roboto.className} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html >
  );
}
