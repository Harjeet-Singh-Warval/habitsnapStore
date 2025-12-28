export const metadata = {
  title: "Developer — HabitSnap",
  description: "Developer social links and contact information.",
};

export default function DeveloperPage() {
  const DEV = {
    name: "Harjeet Singh",
    instagram: [
      { label: "@singh.harjeet666", url: "https://instagram.com/singh.harjeet666" },
      { label: "@harjeet.singh__", url: "https://instagram.com/harjeet.singh__" },
    ],
    linkedin:
      "https://www.linkedin.com/in/harjeet-singh-5288b73a0?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnV8EYZoyoR2tEP4sDcaKuVE3Ft_buCMsQQ2A3FNGcURv8PA9j44dmShSS9q8_aem_B84uFnF8U1BW2jdRKpWPDQ&original_referer=https%3A%2F%2Fl.instagram.com%2F",
    email: "inventiveherry@gmail.com",
  } as const;

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="flex items-center gap-4">
        <img src="/icon.png" alt="HabitSnap icon" className="h-12 w-12 rounded-xl ring-1 ring-slate-200 dark:ring-slate-700" />
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Developer</h1>
          <p className="text-slate-600 dark:text-slate-300">{DEV.name}</p>
        </div>
      </header>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Instagram</h2>
          <ul className="mt-3 list-disc pl-6 text-slate-700 dark:text-slate-300">
            {DEV.instagram.map((acc) => (
              <li key={acc.url}>
                <a className="underline" href={acc.url} target="_blank" rel="noopener noreferrer">
                  {acc.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">LinkedIn</h2>
          <a className="mt-3 inline-block underline text-slate-700 dark:text-slate-300" href={DEV.linkedin} target="_blank" rel="noopener noreferrer">
            View profile
          </a>
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Contact</h2>
        <p className="mt-2 text-slate-700 dark:text-slate-300">
          Email: <a className="underline" href={`mailto:${DEV.email}`}>{DEV.email}</a>
        </p>
      </section>
    </main>
  );
}
