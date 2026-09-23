import Link from "next/link";
import OziHeroModern from "@/components/OziHeroModern";

export default function WidgetPage() {
  return (
    <>
      <OziHeroModern
        title="Assemble from widgets"
        desc="This whole screen is built from ozi_hero_modern(), custom sections, and stock widgets. No design system of your own needed."
        cta="Browse widgets"
        img="/favicon-32x32.png"
      />

      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 sm:p-8 transition hover:-translate-y-1 hover:shadow-xl">
            <h5 className="text-xl font-bold text-slate-900">
              <i className="fas fa-star text-indigo-600 mr-2"></i>Stock widgets
            </h5>
            <p className="mt-2 mb-4 text-sm text-slate-500">Called directly; no install needed.</p>
            <pre className="rounded-xl bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
              <code>
                &lt;?php
                <br />
                ozi_nav_simple(brand: &quot;My Brand&quot;, links: []);
                <br />
                ozi_hero_modern(title: &quot;Hi&quot;, desc: &quot;World&quot;);
                <br />
                ozi_footer_clean(copyright: &quot;My App&quot;);
                <br />
                ?&gt;
              </code>
            </pre>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 sm:p-8 transition hover:-translate-y-1 hover:shadow-xl">
            <h5 className="text-xl font-bold text-slate-900">
              <i className="fas fa-download text-indigo-600 mr-2"></i>Installable widgets
            </h5>
            <p className="mt-2 mb-4 text-sm text-slate-500">
              Fetched from the marketplace, saved to <code>system_files/widgets/</code> and
              auto-registered in <code>system_config.php</code>.
            </p>
            <pre className="rounded-xl bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
              <code>
                php ozi widget list
                <br />
                php ozi widget fab install {"    "}# then call fab();
                <br />
                php ozi audit {"                 "}# verify what is installed
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-3xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 p-10 text-center text-white shadow-lg sm:p-16">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <i className="fas fa-paint-brush mr-2"></i>Your markup works too
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Widgets are a shortcut - not a cage. You can drop any HTML, CSS or JS into a component.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 shadow transition hover:bg-indigo-50"
          >
            Back to the tour
          </Link>
          <Link
            href="/dashboard"
            className="mt-6 ms-3 inline-flex rounded-xl bg-white/15 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/25"
          >
            Visit Dashboard
          </Link>
        </div>
      </div>
    </>
  );
}
