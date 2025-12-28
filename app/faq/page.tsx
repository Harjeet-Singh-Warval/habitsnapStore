export const metadata = {
  title: "FAQ — HabitSnap",
  description: "Frequently asked questions about HabitSnap.",
};

export default function FaqPage() {
  const faqs = [
    {
      q: "Do I need an account?",
      a: "You can explore locally, but creating an account enables sync, social features, and backups.",
    },
    {
      q: "Are ads intrusive?",
      a: "No. Ads are optional and shown sparingly. Streak repair uses rewarded ads only if you opt in.",
    },
    {
      q: "What is a Rewarded Ad/Streak Repair?",
      a: "If you miss a day, you may opt to view a rewarded ad to repair your streak, with sensible limits to prevent abuse.",
    },
    {
      q: "How do notifications work?",
      a: "You control reminders and quiet hours in Settings.",
    },
    {
      q: "How are my photos used?",
      a: "Photos taken as habit proof remain on your device unless you enable cloud backup.",
    },
  ];

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">FAQ</h1>
      <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-slate-900 dark:text-white">
              {f.q}
              <span className="ml-4 text-slate-400 group-open:rotate-180 transition">⌄</span>
            </summary>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{f.a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
