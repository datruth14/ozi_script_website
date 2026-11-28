import Link from "next/link";
import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import {
  dependencyRepositoryUrl,
  formatDependencyDate,
  getDependencyActivity,
  getDependencyIndex,
  type DependencyEntry,
} from "@/lib/dependencies";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "oziDependencies catalog",
  description:
    "Live catalog of oziDependency widgets and plugins with release activity and usage docs.",
};

const installCode = `php ozi widget list
php ozi widget search hero
php ozi widget fab install
php ozi plugin carbon install
php ozi audit`;

function DependencyTable({ entries }: { entries: DependencyEntry[] }) {
  if (entries.length === 0) {
    return <p>No dependencies were found in this category.</p>;
  }

  return (
    <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200">
      <table>
        <thead>
          <tr>
            <th>Dependency</th>
            <th>Source</th>
            <th>Updated</th>
            <th>Docs</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.slug}>
              <td>
                <Link href={`/dependencies/${entry.slug}`} className="font-semibold">
                  {entry.name}
                </Link>
                <p className="mt-1 text-xs text-slate-500">{entry.description}</p>
                {entry.warning ? (
                  <p className="mt-1 text-xs font-semibold text-amber-700">{entry.warning}</p>
                ) : null}
              </td>
              <td>
                <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer">
                  <code>{entry.file}</code>
                </a>
              </td>
              <td>{formatDependencyDate(entry.updatedAt)}</td>
              <td>
                <Link href={`/dependencies/${entry.slug}`}>Open guide</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function DependenciesPage() {
  const [catalog, activity] = await Promise.all([
    getDependencyIndex(),
    getDependencyActivity(),
  ]);

  const widgets = catalog.entries.filter((entry) => entry.kind === "widget");
  const plugins = catalog.entries.filter((entry) => entry.kind === "plugin");

  return (
    <DocsShell
      section="dependencies"
      title="oziDependencies"
      description="Browse the widgets and plugins published in the dependency repository, see what changed recently, and open an install-and-use guide for each one."
      toc={[
        { id: "latest", label: "Latest updates" },
        { id: "widgets", label: "Widgets" },
        { id: "plugins", label: "Plugins" },
        { id: "install", label: "Install flow" },
      ]}
    >
      <section id="latest">
        <div className="flex flex-wrap items-center gap-3">
          <h2>Latest dependency updates</h2>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
              catalog.live && activity.live
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {catalog.live && activity.live ? "Live from GitHub" : "Cached snapshot"}
          </span>
        </div>
        <p>
          This catalog is read from{" "}
          <a href={dependencyRepositoryUrl} target="_blank" rel="noopener noreferrer">
            datruth14/oziDependencies
          </a>{" "}
          and refreshed hourly. New files appear here without a website code change.
        </p>
        <ul>
          {activity.items.map((commit) => (
            <li key={commit.sha}>
              <a href={commit.url} target="_blank" rel="noopener noreferrer">
                <code>{commit.sha}</code> {commit.message}
              </a>{" "}
              — {formatDependencyDate(commit.date)}
            </li>
          ))}
        </ul>
      </section>

      <section id="widgets">
        <h2>Widgets</h2>
        <p>
          Widget files are installed into <code>system_files/widgets/</code> and registered in
          <code> system_config.php</code>. {widgets.length} widget files are currently published.
        </p>
        <DependencyTable entries={widgets} />
      </section>

      <section id="plugins">
        <h2>Plugins</h2>
        <p>
          Plugins are installed into <code>system_files/plugins/</code>. {plugins.length} plugins
          are currently published.
        </p>
        <DependencyTable entries={plugins} />
      </section>

      <section id="install">
        <h2>Install flow</h2>
        <p>
          The CLI copies the dependency into the framework, records its hash for <code>ozi audit</code>
          , and adds the matching <code>require</code> entry. Open any dependency above for its
          exact function signatures and a starter call example.
        </p>
        <CodeBlock
          title="terminal"
          files={[{ label: "Install", code: installCode, language: "bash" }]}
        />
        <p>
          Call style functions before their matching render functions. For example,
          <code> navBarStyle2()</code> emits CSS and <code>navBar2()</code> emits the markup. The
          framework homepage uses <code>heroSection1()</code> because <code>heroSection49()</code>{" "}
          has static demo links.
        </p>
      </section>
    </DocsShell>
  );
}
