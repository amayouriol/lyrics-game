import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { isWebMode } from "@/lib/app-mode";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lyric Drop",
  description: "Sing along and fill in the missing words in your favorite songs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- root layout, so this is global, not per-page */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600&family=Iosevka+Charon:ital,wght@0,300;0,400;0,500;0,700;1,400&family=Iosevka+Charon+Mono:wght@400;500;700&display=swap"
        />
      </head>
      <body>
        {children}
        {/* Visit counts, only for the web version on Vercel: your own copy sends nothing. */}
        {isWebMode() && <Analytics />}
      </body>
    </html>
  );
}
