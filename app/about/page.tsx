export default function AboutPage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          About
        </h1>
        <p className="text-sm text-gray-600">
          A simple Next.js + Tailwind demo with a social-style post feed.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
          <h2 className="text-sm font-semibold text-gray-900">What’s inside</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
              Remote images via Next Image (Google Cloud Storage)
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
              Typed mock feed data and card-based UI
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
              Shared header across routes using the App Router
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
          <h2 className="text-sm font-semibold text-gray-900">Performance notes</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            The UI is kept lightweight with optimized remote images, a single shared
            header, and small render optimizations (like reusing date formatters).
          </p>
          <p className="mt-3 text-xs text-gray-500">
            Tip: run <span className="font-mono">npm run build</span> to see the
            production bundle.
          </p>
        </div>
      </div>
    </section>
  );
}
