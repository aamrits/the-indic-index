import type { Metadata } from "next";
import { Amarante, Cormorant_Garamond, Syne_Mono } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { IntroRouteGuard } from "@/components/layout/IntroRouteGuard";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import "@/assets/globals.css";

const amarante = Amarante({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-amarante",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const syneMono = Syne_Mono({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-syne-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Indic Index",
    template: "%s | The Indic Index",
  },
  description:
    "An interactive exploration of Indic personalities, scriptures, and philosophical wisdom.",
  icons: {
    icon: { url: "/diya.svg", type: "image/svg+xml" },
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("indic-wisdom-theme");
    var theme = (saved === "light" || saved === "dark")
      ? saved
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${amarante.variable} ${cormorantGaramond.variable} ${syneMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <IntroRouteGuard />
        <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-8 py-4">
          <header className="flex shrink-0 items-center justify-between border-b border-[var(--border)] pb-3">
            <div className="flex items-baseline gap-3">
              <Link
                href="/"
                className="font-display text-2xl tracking-wide text-[var(--foreground)] transition-opacity hover:opacity-80"
              >
                The Indic Index
              </Link>
              <span className="hidden text-sm tracking-wider text-[var(--muted)] sm:inline">
                Basics of Indian Scriptures
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/glossary"
                className="text-sm font-medium tracking-wider text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                Glossary
              </Link>
              <ThemeToggle />
            </div>
          </header>

          <main className="flex min-h-0 flex-1 flex-col py-4">{children}</main>
        </div>
      </body>
    </html>
  );
}
