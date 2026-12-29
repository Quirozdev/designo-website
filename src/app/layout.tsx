import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import Header from "@/shared/components/header/header";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Designo",
  description: "Designo multi-page website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} h-full antialiased`}>
      <body className="min-h-dvh px-6 md:px-10">
        <Header />
        <main className="mx-auto flex max-w-6xl flex-col gap-y-30 xl:gap-y-40">
          {children}
        </main>
      </body>
    </html>
  );
}
