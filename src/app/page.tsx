import Link from "next/link";
import OziHeroModern from "@/components/OziHeroModern";
import { ReleaseHighlights } from "@/components/ReleaseUpdates";
import { ApiPingCard, DeviceBridgeCard } from "@/components/HomeDemos";

export default function Home() {
  return (
    <>
      <OziHeroModern
        title="Build bigger apps without slowing down"
        desc="oziScript is now large-app ready: PSR-4 services, built-in auth, CSRF and rate limits, transactions, real tests and CI — while the simple widget workflow stays exactly the same."
        cta="See the latest updates"
        ctaHref="/updates"
        img="/icons/android-chrome-192x192.png"
      />

      <ReleaseHighlights />

      <div className="mx-auto max-w-6xl px-4 py-16" id="tour">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">
          <i className="fas fa-route text-indigo-600 mr-2"></i>How a page is assembled
        </h2>
        <p className="mt-3 text-center text-slate-500">
          One URL &rarr; one screen file &rarr; one view function &rarr; one component that prints
          widgets.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-3 text-indigo-600" style={{ fontSize: "2rem" }}>
              <i className="fas fa-compass"></i>
            </div>
            <h5 className="font-bold text-slate-900">1. URL</h5>
            <p className="mt-2 mb-3 text-sm text-slate-500">
              The pretty URL decides the screen. Everything after the screen name becomes $_GET
              pairs.
            </p>
            <pre className="mb-0 rounded-xl bg-slate-900 p-3 text-left text-xs text-slate-100 overflow-x-auto">
              <code>/about/productId/123</code>
            </pre>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-3 text-indigo-600" style={{ fontSize: "2rem" }}>
              <i className="fas fa-file-alt"></i>
            </div>
            <h5 className="font-bold text-slate-900">2. Screen</h5>
            <p className="mt-2 mb-3 text-sm text-slate-500">
              A tiny router file. It just calls the screen&apos;s view function. That&apos;s all.
            </p>
            <pre className="mb-0 rounded-xl bg-slate-900 p-3 text-left text-xs text-slate-100 overflow-x-auto">
              <code>&lt;?php about(); ?&gt;</code>
            </pre>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-3 text-indigo-600" style={{ fontSize: "2rem" }}>
              <i className="fas fa-list-ol"></i>
            </div>
            <h5 className="font-bold text-slate-900">3. View</h5>
            <p className="mt-2 mb-3 text-sm text-slate-500">
              Registered in <code>view.php</code>. Connects a screen name to a component file.
            </p>
            <pre className="mb-0 rounded-xl bg-slate-900 p-3 text-left text-xs text-slate-100 overflow-x-auto">
              <code>
                function about() {"{"}
                <br />
                {"    "}require &quot;components/about.php&quot;;
                <br />
                {"}"}
              </code>
            </pre>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-3 text-indigo-600" style={{ fontSize: "2rem" }}>
              <i className="fas fa-cubes"></i>
            </div>
            <h5 className="font-bold text-slate-900">4. Component</h5>
            <p className="mt-2 mb-3 text-sm text-slate-500">
              Your UI. Call widgets in order. This page <em>is</em> such a component.
            </p>
            <pre className="mb-0 rounded-xl bg-slate-900 p-3 text-left text-xs text-slate-100 overflow-x-auto">
              <code>
                ozi_nav_simple(...);
                <br />
                ozi_hero_modern(...);
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 sm:p-10 transition hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            <i className="fas fa-rocket text-indigo-600 mr-2"></i>Make your first page in 3 steps
          </h2>

          <div className="mt-8 flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
              1
            </span>
            <div className="min-w-0">
              <h6 className="font-bold text-slate-900">
                Create the screen (CLI wires route + view + component)
              </h6>
              <pre className="mt-2 rounded-xl bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
                <code>php ozi screen about create</code>
              </pre>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
              2
            </span>
            <div className="min-w-0">
              <h6 className="font-bold text-slate-900">
                Open <code>components/about.php</code> and assemble widgets
              </h6>
              <pre className="mt-2 rounded-xl bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
                <code>
                  &lt;?php
                  <br />
                  ozi_nav_simple(brand: &quot;My App&quot;, links: [&quot;Home&quot; =&gt;
                  linkTo(&quot;homepage&quot;)]);
                  <br />
                  ozi_hero_modern(title: &quot;Hello!&quot;, desc: &quot;My first oziScript
                  page.&quot;);
                  <br />
                  ozi_footer_clean(copyright: &quot;My App&quot;);
                  <br />
                  ?&gt;
                </code>
              </pre>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
              3
            </span>
            <div className="min-w-0">
              <h6 className="font-bold text-slate-900">Visit it</h6>
              <pre className="mt-2 rounded-xl bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
                <code>http://localhost:3000/about</code>
              </pre>
              <p className="mt-2 text-sm text-slate-500">
                Need a different widget? <code>php ozi widget list</code> then{" "}
                <code>php ozi widget &lt;name&gt; install</code>.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 sm:p-8 transition hover:-translate-y-1 hover:shadow-xl">
            <h5 className="text-xl font-bold text-slate-900">
              <i className="fas fa-link text-indigo-600 mr-2"></i>Pretty URLs &amp; parameters
            </h5>
            <p className="mt-2 text-sm text-slate-500">
              <code>linkTo(&quot;about&&productId=123&quot;)</code> generates{" "}
              <code>/about/productId/123</code>, and the router puts <code>productId=123</code> into{" "}
              <code>$_GET</code> automatically.
            </p>
            <pre className="mt-4 mb-4 rounded-xl bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
              <code>
                &lt;?php
                <br />
                {"// Link ..."}
                <br />
                echo linkTo(&quot;about&&productId=123&quot;); // /about/productId/123
                <br />
                <br />
                {"// ... and on the destination component:"}
                <br />
                echo $_GET[&apos;productId&apos;]; // 123
                <br />
                ?&gt;
              </code>
            </pre>
            <Link
              href="/"
              className="inline-flex rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to top
            </Link>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 sm:p-8 transition hover:-translate-y-1 hover:shadow-xl">
            <h5 className="text-xl font-bold text-slate-900">
              <i className="fas fa-mobile-alt text-indigo-600 mr-2"></i>Device Bridge (live)
            </h5>
            <p className="mt-2 text-sm text-slate-500">
              <code>OziDevice</code> is available on every page - one API for Web, PWA, Electron,
              Capacitor and native Android. This card reads it with a few lines of vanilla JS.
            </p>
            <DeviceBridgeCard />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md shadow-slate-900/5 sm:p-10 transition hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            <i className="fas fa-database text-indigo-600 mr-2"></i>Calling your backend as JSON
          </h2>
          <p className="mt-3 text-slate-500">
            Cores in <code>cores/api/</code> become raw JSON endpoints at{" "}
            <code>/api/&lt;name&gt;</code>. Native apps, scripts and this page all use the same
            endpoint. Try it - the result of the ping endpoint appears below.
          </p>
          <pre className="mt-4 rounded-xl bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
            <code>
              {"// cores/api/ping.php  (already shipped with the framework)"}
              <br />
              api_require_method(&quot;GET&quot;, &quot;POST&quot;);
              <br />
              api_response([&quot;status&quot; =&gt; &quot;ok&quot;, &quot;name&quot; =&gt;
              ozi_app_config(&quot;name&quot;)]);
            </code>
          </pre>
          <ApiPingCard />
        </div>
      </div>
    </>
  );
}
