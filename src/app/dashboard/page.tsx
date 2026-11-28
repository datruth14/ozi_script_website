import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import { DashboardPlatform } from "@/components/HomeDemos";
import { releaseSnapshot } from "@/lib/updates";

export const metadata: Metadata = {
  title: "Framework dashboard",
  description: "Live framework status, release snapshot and configuration notes.",
};

const shellCode = `<?php
// system_files/config/app.php
"sidebar" => [
    "enabled" => false, // this site supplies its own docs shell
    "brand"   => "oziScript",
    "links"   => [
        "Docs" => linkTo("docs"),
    ],
],`;

export default function DashboardPage() {
  return (
    <DocsShell
      section="dashboard"
      title="Framework dashboard"
      description="A quick status panel for the framework and this deployment. The site shell is now a top navbar plus docs sidebar instead of the classic app sidebar."
      toc={[
        { id: "status", label: "Status" },
        { id: "shell", label: "Site shell" },
      ]}
    >
      <section id="status">
        <h2>Status</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "fas fa-circle-check", label: "CI", value: "Green", note: releaseSnapshot.commit },
            { icon: "fas fa-chart-line", label: "Coverage", value: releaseSnapshot.coverage, note: "80% gate" },
            { icon: "fas fa-flask", label: "Tests", value: `${releaseSnapshot.tests}/${releaseSnapshot.assertions}`, note: "tests / assertions" },
            { icon: "fas fa-desktop", label: "Platform", value: <DashboardPlatform />, note: "OziDevice" },
          ].map((card) => (
            <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <i className={card.icon} aria-hidden="true"></i>
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-500">{card.label}</p>
                  <p className="text-xl font-extrabold text-slate-950">{card.value}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-400">{card.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-6">
          Full release detail lives on the <a href="/releases">Releases</a> page and the{" "}
          <a href="/updates">updates feed</a>.
        </p>
      </section>

      <section id="shell">
        <h2>Site shell</h2>
        <p>
          The global sidebar is disabled for this documentation site. Screens are free to render a
          top navbar and their own docs sidebar; the classic app shell remains available by setting{" "}
          <code>enabled</code> back to <code>true</code>.
        </p>
        <CodeBlock
          title="system_files/config/app.php"
          files={[{ label: "PHP", code: shellCode, language: "PHP" }]}
        />
      </section>
    </DocsShell>
  );
}
