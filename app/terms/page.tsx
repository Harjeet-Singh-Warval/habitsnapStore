import fs from "fs";
import path from "path";
import { renderMarkdown } from "@/lib/markdown";

export const metadata = {
  title: "Terms of Service — HabitSnap",
  description: "Read the HabitSnap Terms of Service.",
};

function getMarkdown() {
  const filePath = path.join(process.cwd(), "TERMS_OF_SERVICE.md");
  return fs.readFileSync(filePath, "utf8");
}

export default function TermsPage() {
  const md = getMarkdown();
  const html = renderMarkdown(md);
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Terms of Service</h1>
      <article
        className="prose prose-invert:prose-invert mt-6 rounded-xl border border-slate-200 bg-white p-6 text-sm leading-relaxed shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </main>
  );
}
