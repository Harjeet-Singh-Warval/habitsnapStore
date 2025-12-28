import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HabitSnap — Build habits, keep streaks",
  description: "Quick habit snaps, smart analytics, and fair streak repair to keep you consistent.",
};

import ThemeToggle from "@/components/ThemeToggle";
import SiteNav from "@/components/SiteNav";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const setThemeScript = `
    try {
      const stored = localStorage.getItem('theme') || 'system';
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = stored === 'dark' || (stored === 'system' && prefersDark);
      if (isDark) document.documentElement.classList.add('dark');
    } catch {}
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setThemeScript }} />
      </head>
      <body className="min-h-screen bg-white text-slate-800 antialiased dark:bg-slate-900 dark:text-slate-100">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
            <div className="flex items-center gap-2">
              <a href="/" className="flex items-center gap-2">
                <img src="/icon.png" alt="HabitSnap icon" className="h-7 w-7 rounded-md shadow ring-1 ring-slate-200 dark:ring-slate-700" />
                <span className="text-sm font-semibold">HabitSnap</span>
              </a>
            </div>
            <nav className="hidden items-center gap-6 text-base text-slate-700 md:flex dark:text-slate-300">
              <a href="/features" className="hover:text-slate-900 dark:hover:text-white">Features</a>
              <a href="/download" className="hover:text-slate-900 dark:hover:text-white">Download</a>
              <a href="/faq" className="hover:text-slate-900 dark:hover:text-white">FAQ</a>
              <a href="/developer" className="hover:text-slate-900 dark:hover:text-white">Developer</a>
              <a href="/privacy" className="hover:text-slate-900 dark:hover:text-white">Privacy</a>
              <a href="/terms" className="hover:text-slate-900 dark:hover:text-white">Terms</a>
              <ThemeToggle />
            </nav>
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <SiteNav />
            </div>
          </div>
        </header>
        {children}
          <footer className="mt-auto border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between text-base text-slate-500">
              <div>© {new Date().getFullYear()} HabitSnap. All rights reserved.</div>
              <div className="mt-2 sm:mt-0 flex flex-wrap items-center gap-4">
                <a href="/privacy" className="hover:text-slate-700 dark:hover:text-slate-300">Privacy</a>
                <a href="/terms" className="hover:text-slate-700 dark:hover:text-slate-300">Terms</a>
                <span className="hidden sm:inline">•</span>
                <span>Contact:</span>
                <a href="mailto:inventiveherry@gmail.com" className="hover:text-slate-700 dark:hover:text-slate-300">inventiveherry@gmail.com</a>
                <span className="hidden sm:inline">•</span>
                <span>Dev credits:</span>
                <a href="https://instagram.com/singh.harjeet666" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 dark:hover:text-slate-300">IG1</a>
                <a href="https://instagram.com/harjeet.singh__" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 dark:hover:text-slate-300">IG2</a>
                <a href="https://www.linkedin.com/in/harjeet-singh-5288b73a0?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnV8EYZoyoR2tEP4sDcaKuVE3Ft_buCMsQQ2A3FNGcURv8PA9j44dmShSS9q8_aem_B84uFnF8U1BW2jdRKpWPDQ&original_referer=https%3A%2F%2Fl.instagram.com%2F" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 dark:hover:text-slate-300">LinkedIn</a>
              </div>
            </div>
          </footer>
      </body>
    </html>
  );
}
