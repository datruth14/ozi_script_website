import Link from "next/link";
import CodeBlock from "@/components/site/CodeBlock";
import { releaseSnapshot } from "@/lib/updates";

const phpExample = `<?php
// components/home.php — assemble the UI from widgets
ozi_nav_simple(
    brand: "oziScript",
    links: ["Docs" => linkTo("docs")]
);

ozi_hero_modern(
    title: "Hello World 👋 🌍",
    desc: call_bk_request("status")
);

fab(icon: "github", href: $repo);`;

const jsExample = `// app.js — one device API everywhere
const status = await call_bk_request("status");
const battery = await OziDevice.getBattery();

console.log(status.ok);       // true
console.log(battery.level);   // 0.86`;

const files = [
  { label: "index.php", code: phpExample, language: "PHP + oziDependency widgets" },
  { label: "app.js", code: jsExample, language: "OziDevice bridge" },
];

function Phone({ label, tone }: { label: string; tone: string }) {
  return (
    <div className="w-28 rotate-[-4deg] rounded-[1.6rem] border-[7px] border-slate-900 bg-white p-2 shadow-2xl shadow-slate-950/30 sm:w-32">
      <div className="rounded-[1rem] bg-slate-50 p-2.5">
        <div className={`h-12 rounded-lg ${tone}`}></div>
        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-slate-200"></div>
        <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-slate-200"></div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-white px-2 py-1.5 text-[8px] font-bold text-slate-500 shadow-sm">
          <span>{label}</span>
          <i className="fas fa-signal text-indigo-500" aria-hidden="true"></i>
        </div>
      </div>
    </div>
  );
}

/** React port of oziDependencies heroSection49() with a React Native.dev-style hero. */
export default function OziHero49() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-blue-600 to-indigo-700 text-white">
      <div className="ozi-dot-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true"></div>
      <div
        className="pointer-events-none absolute -right-28 -top-40 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        aria-hidden="true"
      ></div>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-8 lg:py-20">
        <div className="ozi-fade-up min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-emerald-300 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
            </span>
            {releaseSnapshot.date} release · {releaseSnapshot.commit}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Learn once,
            <br />
            build anywhere.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-blue-50">
            Create web, PWA and native apps with PHP widgets and cores. oziScript keeps the simple
            widget workflow while giving large apps services, security, tests and CI.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/docs#quickstart"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-indigo-700 shadow-lg shadow-blue-950/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Get Started <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              Learn the Basics
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-blue-100">
            <span>
              <i className="fas fa-circle-check mr-1.5 text-emerald-300" aria-hidden="true"></i>
              CI green
            </span>
            <span>
              <i className="fas fa-chart-line mr-1.5 text-emerald-300" aria-hidden="true"></i>
              {releaseSnapshot.coverage} coverage
            </span>
            <span>
              <i className="fas fa-flask mr-1.5 text-emerald-300" aria-hidden="true"></i>
              {releaseSnapshot.tests} tests
            </span>
            <span>
              <i className="fas fa-database mr-1.5 text-emerald-300" aria-hidden="true"></i>
              one database.sql
            </span>
          </div>
        </div>

        <div className="ozi-fade-up relative min-w-0 w-full max-w-full">
          <div className="relative w-full min-w-0 max-w-full rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl shadow-blue-950/30 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 rounded-t-xl bg-slate-900 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
              <span className="ml-3 text-[11px] font-semibold text-slate-400">
                oziScript · Hello World
              </span>
            </div>
            <CodeBlock files={files} title="hello-world" className="rounded-t-none border-slate-800" />
          </div>

          <div className="ozi-float absolute -bottom-10 left-0 hidden items-end gap-3 sm:flex sm:-left-2 lg:-left-4">
            <Phone label="Android" tone="bg-gradient-to-br from-emerald-400 to-teal-500" />
            <Phone label="iOS" tone="bg-gradient-to-br from-sky-400 to-indigo-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
