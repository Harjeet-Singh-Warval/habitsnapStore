export const metadata = {
  title: "Download — HabitSnap",
  description: "Download HabitSnap on Google Play or via direct APK for testing.",
};

export default function DownloadPage() {
  // TODO: Replace placeholders with your real links (provide to Rovo Dev when ready)
  const GOOGLE_PLAY_URL = "#"; // Update when Play listing is available
  const APK_URL = "/downloads/app-release.apk"; // path in public/downloads
  const CONTACT_EMAIL = "inventiveherry@gmail.com"; // updated contact email
  const DEV_CREDITS = {
    instagram: [
      "https://instagram.com/singh.harjeet666",
      "https://instagram.com/harjeet.singh__",
    ],
    linkedin: "https://www.linkedin.com/in/harjeet-singh-5288b73a0?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnV8EYZoyoR2tEP4sDcaKuVE3Ft_buCMsQQ2A3FNGcURv8PA9j44dmShSS9q8_aem_B84uFnF8U1BW2jdRKpWPDQ&original_referer=https%3A%2F%2Fl.instagram.com%2F",
  } as const;

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Download HabitSnap</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Get the latest version of HabitSnap. Choose Google Play or direct APK for testers.
      </p>

      <div className="mt-8 space-y-4">
        <button
          type="button"
          disabled
          title="Coming soon"
          className="block w-full rounded-lg border border-slate-200 bg-white p-5 text-center font-medium text-slate-900 opacity-60 shadow-sm cursor-not-allowed dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        >
          Google Play (coming soon)
        </button>

        <a
          href={APK_URL}
          download
          className="block w-full rounded-lg bg-brand px-7 py-4 text-center text-base font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          Download APK
        </a>
      </div>

      <section className="mt-10" id="install">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">How to install (APK)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-base text-slate-600 dark:text-slate-300">
          <li>Download the APK using the button above.</li>
          <li>When prompted, allow installs from unknown apps for your browser.</li>
          <li>Open the APK from your downloads and tap Install. Launch HabitSnap from your home screen.</li>
        </ol>
        <p className="mt-2 text-xs text-slate-500">Tip: Only install APKs you trust.</p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Need help?</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Contact us at <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Credits</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Developed by Harjeet Singh.</p>
        <ul className="mt-3 list-disc pl-6 text-slate-600 dark:text-slate-300">
          {DEV_CREDITS.instagram.map((url) => (
            <li key={url}><a className="underline" href={url} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          ))}
          <li><a className="underline" href={DEV_CREDITS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
      </section>
    </main>
  );
}
