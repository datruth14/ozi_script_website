import Link from "next/link";
import type { Metadata } from "next";
import OziHero49 from "@/components/site/OziHero49";
import OziCardItem from "@/components/site/OziCardItem";
import CodeBlock from "@/components/site/CodeBlock";
import { ApiPingCard, DeviceBridgeCard } from "@/components/HomeDemos";
import { cliSteps, siteConfig, widgetCatalog } from "@/lib/site";
import { releaseSnapshot } from "@/lib/updates";
import { formatDependencyDate, getDependencyActivity } from "@/lib/dependencies";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "oziScript — Learn once, build anywhere",
  description:
    "Create web, PWA and native apps with PHP widgets and cores. A documentation site inspired by React Native, built with oziDependency widget patterns.",
};

const phpNative = `<?php
// cores/api/status.php
api_require_method("GET", "POST");
api_response([
    "status" => "ok",
    "name"   => ozi_app_config("name"),
]);`;

const jsNative = `// Native or PWA app
const status = await call_bk_request("status");
const device = {
  platform: await OziDevice.getPlatform(),
  battery: await OziDevice.getBattery(),
};

render({ status, device });`;

const cliCode = cliSteps.map((step) => `$ ${step.command}`).join("\n\n");

const features = [
  {
    icon: "fas fa-layer-group",
    title: "Written in PHP, rendered everywhere",
    description:
      "One component can serve a web page, a PWA, an Electron shell or a native Capacitor view. Routes stay tiny; cores hold the logic.",
    href: "/architecture",
    eyebrow: "Architecture",
  },
  {
    icon: "fas fa-cubes",
    title: "Widget powered",
    description:
      "Install oziDependencies widgets, register them once, then call them in order. The site you are reading uses ports of the same patterns.",
    href: "/components",
    eyebrow: "UI",
  },
  {
    icon: "fas fa-shield-halved",
    title: "Safe for larger apps",
    description:
      "PSR-4 services, auth and roles, CSRF tokens, rate limits and structured errors are built into the framework, not bolted on.",
    href: "/apis#security",
    eyebrow: "Security",
  },
  {
    icon: "fas fa-flask",
    title: "Proof on every push",
    description:
      `${releaseSnapshot.tests} PHPUnit tests and ${releaseSnapshot.assertions} assertions gate every change at ${releaseSnapshot.coverage} coverage.`,
    href: "/releases",
    eyebrow: "CI",
  },
];

export default async function Home() {
  const dependencyActivity = await getDependencyActivity();

  return (
    <>
      <OziHero49 />

      <section id="why" className="mx-auto max-w-[1440px] px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Why oziScript
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Written in PHP, rendered everywhere.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Keep the approachable widget workflow you already know. Underneath, oziScript gives a
              growing app the structure it needs: PSR-4 cores, a service container, one database,
              tested APIs and a clear release path.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-slate-700">
              {[
                "One URL → one screen → one view → one component",
                "Global ozi_db_*() shims keep older apps working",
                "ozi_core_require_screen() remains supported",
                "Nginx deny rules and a front-controller guard keep cores private",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <i className="fas fa-check mt-0.5 text-emerald-500" aria-hidden="true"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/docs"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Read the docs <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <OziCardItem key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section id="native" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Native development
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Native development for everyone.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Build once with PHP widgets and call the same backend from a native shell. Cores become
              JSON APIs, and OziDevice gives every target one familiar interface.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <CodeBlock
              title="Shared backend + device bridge"
              files={[
                { label: "status.php", code: phpNative, language: "cores/api/status.php" },
                { label: "app.js", code: jsNative, language: "OziDevice" },
              ]}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900">
                  <i className="fas fa-mobile-screen-button mr-2 text-indigo-600" aria-hidden="true"></i>
                  Live device bridge
                </h3>
                <DeviceBridgeCard />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900">
                  <i className="fas fa-plug mr-2 text-indigo-600" aria-hidden="true"></i>
                  Live API call
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  The ping endpoint is served by this deployment and shared with native apps.
                </p>
                <ApiPingCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cli" className="mx-auto max-w-[1440px] px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Developer experience
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Get a head start with the ozi CLI.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Scaffold screens, install widgets from oziDependencies, audit the app and run the
              native pre-flight without memorising file paths.
            </p>
            <ol className="mt-8 space-y-6">
              {cliSteps.map((step, index) => (
                <li key={step.command} className="flex gap-4">
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">{step.label}</p>
                    <p className="mt-1 text-sm text-slate-600">{step.detail}</p>
                    <code className="mt-2 inline-block rounded bg-slate-900 px-2 py-1 text-xs text-indigo-200">
                      {step.command}
                    </code>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:sticky lg:top-24">
            <CodeBlock
              title="terminal"
              files={[{ label: "ozi CLI", code: cliCode, language: "bash" }]}
            />
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-5">
              <p className="text-sm font-bold text-amber-900">One database, on purpose</p>
              <p className="mt-2 text-sm leading-6 text-amber-900/80">
                Only <code>database.sql</code> ships. MySQL settings live in{" "}
                <code>system_files/config/db_config.php</code> with <code>.env</code> overrides and no
                committed secrets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="widgets" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                oziDependencies
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Widget powered. Community driven.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                The PHP framework calls the real widgets from the dependency repository. This Vercel
                site ports the same visual patterns into React so the live docs match.
              </p>
            </div>
            <a
              href={siteConfig.dependencies}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              <i className="fab fa-github" aria-hidden="true"></i> Browse oziDependencies
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {widgetCatalog.map((widget) => (
              <div
                key={widget.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <code className="text-sm font-bold text-indigo-700">{widget.name}</code>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    React → {widget.port}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{widget.description}</p>
                <p className="mt-4 break-words rounded-lg bg-slate-950 p-3 text-[11px] leading-5 text-slate-300">
                  {widget.signature}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/components"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Open the widget catalog <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </Link>
            <Link
              href="/dependencies"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              See all dependencies <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </Link>
            <span className="text-sm text-slate-500">
              <code>linkTo.php</code> is intentionally excluded because it collides with the core{" "}
              <code>linkTo()</code> helper.
            </span>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                  Latest dependency activity
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-950">
                  Fresh from the dependency repo
                </h3>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                  dependencyActivity.live
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {dependencyActivity.live ? "Live from GitHub" : "Cached snapshot"}
              </span>
            </div>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {dependencyActivity.items.slice(0, 3).map((commit) => (
                <li key={commit.sha} className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <a
                    href={commit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-words text-sm font-semibold text-indigo-700 hover:text-indigo-900"
                  >
                    {commit.message}
                  </a>
                  <p className="mt-2 text-xs text-slate-500">
                    <code>{commit.sha}</code> · {formatDependencyDate(commit.date)}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/dependencies#latest"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Read all dependency updates <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </section>

      <section id="release" className="mx-auto max-w-[1440px] px-5 py-20 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-xl shadow-slate-900/20">
          <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                Latest snapshot · {releaseSnapshot.date}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Fresh from GitHub → Vercel.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Commit <code className="text-indigo-300">{releaseSnapshot.commit}</code> passed the
                framework CI gate. The same release facts drive this site and the PHP documentation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/updates"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-blue-50"
                >
                  Read the updates <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
                </Link>
                <a
                  href={releaseSnapshot.links.workflow}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500"
                >
                  <i className="fas fa-circle-check text-emerald-400" aria-hidden="true"></i>
                  View CI run
                </a>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "CI", value: "Green", note: `on ${releaseSnapshot.commit}` },
                { label: "Coverage", value: releaseSnapshot.coverage, note: "80% gate" },
                {
                  label: "Tests",
                  value: `${releaseSnapshot.tests}/${releaseSnapshot.assertions}`,
                  note: "tests / assertions",
                },
                { label: "Database", value: "1 file", note: "database.sql only" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <OziCardItem
              icon="fas fa-book"
              title="Guides"
              description="Follow a page from URL to widget and ship your first screen."
              href="/docs"
            />
            <OziCardItem
              icon="fas fa-users"
              title="Community"
              description="Find the repository, issues, CI status and the dependency project."
              href="/community"
            />
            <OziCardItem
              icon="fas fa-newspaper"
              title="Blog"
              description="Release notes and practical notes on building with oziScript."
              href="/blog"
            />
            <OziCardItem
              icon="fas fa-desktop"
              title="Showcase"
              description="See the patterns teams build with one component and one core set."
              href="/showcase"
            />
          </div>
        </div>
      </section>
    </>
  );
}
