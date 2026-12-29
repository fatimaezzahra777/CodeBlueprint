import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "CodeBlueprint : apprendre les Design Patterns",
    template: "%s | CodeBlueprint",
  },
  description: "Cours gratuits sur les Design Patterns avec TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main className="mx-auto max-w-5xl p-4">{children}</main>
      </body>
    </html>
  );
}