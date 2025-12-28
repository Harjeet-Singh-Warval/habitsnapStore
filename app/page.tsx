export default function Page() {
  // Customize these placeholders after generation:
  const APP_NAME = "HabitSnap"; // App name
  const BRAND_HEX = "#6366F1"; // Replace with your brand color (e.g., #3B82F6)
  const APK_PATH = "/downloads/app-release.apk"; // Keep as-is
  const QR_SRC = "/qr-placeholder.svg"; // Replace with your QR image path

  const features = [
    { title: "Fast & Lightweight", desc: "Optimized performance for smooth usage.", icon: (
      <svg className="h-6 w-6 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M3 6h18M3 18h18" />
      </svg>
    )},
    { title: "Secure", desc: "Your data stays private and protected.", icon: (
      <svg className="h-6 w-6 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    )},
    { title: "Modern UI", desc: "Clean design that feels at home on Android.", icon: (
      <svg className="h-6 w-6 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )},
  ];

  return (
    <main className="grid grid-cols-1 gap-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:flex lg:items-center lg:gap-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-300 dark:ring-indigo-400/20">
              <span style={{ color: BRAND_HEX }}>New</span> {APP_NAME}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <img src="/icon.png" alt={`${APP_NAME} icon`} className="h-14 w-14 rounded-xl shadow ring-1 ring-slate-200 dark:ring-slate-700" />
              <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
                Experience {APP_NAME}
              </h1>
            </div>
            <p className="mt-4 text-xl leading-8 text-slate-600 dark:text-slate-300">
              A modern Android app designed to help you get more done with less effort.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a
                href={APK_PATH}
                download
                className="inline-flex items-center justify-center rounded-lg bg-brand px-7 py-4 text-white text-base font-semibold shadow-sm transition hover:opacity-90"
                style={{ backgroundColor: BRAND_HEX }}
              >
                Download APK
              </a>
              <a href="#how-to-install" className="text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                How to install
              </a>
            </div>
          </div>
          {/* Visual placeholder */}
          <div className="mt-12 flex-1 lg:mt-0">
            <div className="mx-auto h-96 max-w-sm rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="h-full rounded-[1.5rem] bg-gradient-to-br from-indigo-100 via-white to-indigo-50 dark:from-indigo-950 dark:via-slate-900 dark:to-indigo-900/30" />
            </div>
          </div>
        </div>
      </section>

      {/* How to Install */}
      <section id="how-to-install" className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">How to install</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base text-slate-700 dark:text-slate-300">
          <li>
            Download the APK: tap “Download APK” above or scan the QR code below.
          </li>
          <li>
            Allow installs from unknown apps: when prompted, tap Settings and enable the toggle for your browser (you can turn it off later).
          </li>
          <li>
            Open the APK from your downloads and tap Install. Launch {APP_NAME} from your home screen.
          </li>
        </ol>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Tip: Android shows this warning for apps installed outside Play Store. Only install APKs you trust.
        </p>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Features</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-400/10">
                {f.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QR Code */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex md:items-center md:justify-between dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Download via QR</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Scan with your Android camera to download the APK directly.</p>
            <a
              href={APK_PATH}
              download
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-white text-base font-semibold shadow-sm transition hover:opacity-90"
              style={{ backgroundColor: BRAND_HEX }}
            >
              Download APK
            </a>
          </div>
          <a href={APK_PATH} download className="mt-6 block w-full max-w-[180px] md:mt-0">
            <img src={QR_SRC} alt="QR code linking to APK" className="h-auto w-full rounded-md border border-slate-200" />
          </a>
        </div>
      </section>

      {/* Email capture */}
      <section className="mx-auto mb-20 max-w-3xl px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Get updates</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Join the list to get the latest releases of {APP_NAME}.</p>
          <form className="mt-4 flex flex-col gap-3 sm:flex-row" action="https://formspree.io/f/your-id" method="POST">
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-base focus:border-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-brand px-7 py-4 font-semibold text-white shadow-sm transition hover:opacity-90"
              style={{ backgroundColor: BRAND_HEX }}
            >
              Subscribe
            </button>
          </form>
          <p className="mt-2 text-xs text-slate-500">We respect your privacy. Unsubscribe anytime.</p>
        </div>
      </section>

      <footer className="mt-auto border-t border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved. • Contact: <a className="underline" href="mailto:inventiveherry@gmail.com">inventiveherry@gmail.com</a>
        </div>
      </footer>
    </main>
  );
}
