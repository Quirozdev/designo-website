import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import Header from "@/shared/components/header/header";
import Footer from "@/shared/components/footer/footer";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Designo",
    default: "Designo",
  },
  description: "Designo multi-page website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-y-30 xl:gap-y-40">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
