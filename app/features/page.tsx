export const metadata = {
  title: "Features — HabitSnap",
  description: "Explore HabitSnap features: Habit Snap, Streak Repair, Smart Analytics, Social Challenges, Rewards, and Privacy-first design.",
};

export default function FeaturesPage() {
  const features = [
    {
      title: "Streak Protection & Repair",
      desc: "Missed a day? Use optional rewarded ads to repair streaks fairly and transparently.",
    },
    {
      title: "Habit Snap",
      desc: "Capture a quick photo to keep yourself accountable and track habit completion.",
    },
    {
      title: "Smart Analytics",
      desc: "Visualize progress with charts, heatmaps, and streak trends to stay motivated.",
    },
    {
      title: "Friends & Challenges",
      desc: "Invite friends, share streaks, and take on challenges together.",
    },
    {
      title: "Rewards & Gamification",
      desc: "Earn badges and levels, and celebrate wins with delightful visuals.",
    },
    {
      title: "Privacy-First",
      desc: "You control your data and visibility. Clear policies and options.",
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Features</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Built to help you build habits, keep streaks, and stay motivated.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{f.title}</h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{f.desc}</p>
          </div>
        ))}
      </div>
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">How Streak Repair Works</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-600 dark:text-slate-300">
            <li>Attempt action and miss a day</li>
            <li>Opt-in to view a rewarded ad</li>
            <li>On completion, the streak is repaired (with sensible limits)</li>
          </ol>
          <p className="mt-2 text-sm text-slate-500">Always optional and transparent. No forced ads.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">Analytics & Insights</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600 dark:text-slate-300">
            <li>Streak trends and completion rate</li>
            <li>Heatmap and habit calendar</li>
            <li>Badges and levels to celebrate milestones</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
