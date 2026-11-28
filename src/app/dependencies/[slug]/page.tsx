import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import {
  formatDependencyDate,
  getDependencyDoc,
  staticDependencySlugs,
} from "@/lib/dependencies";

export const revalidate = 3600;

export function generateStaticParams() {
  return staticDependencySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDependencyDoc(slug);
  if (!doc) return { title: "Dependency not found" };
  return {
    title: `${doc.entry.name} — oziDependency guide`,
    description: doc.entry.description,
  };
}

export default async function DependencyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await getDependencyDoc(slug);
  if (!doc) notFound();

  const { entry } = doc;
  const sourcePreview = doc.source ? doc.source.slice(0, 6000) : null;
  const files = [
    { label: "Install", code: entry.installCommand, language: "bash" },
    { label: "Usage", code: doc.usage, language: "PHP" },
    { label: "Guide", code: doc.guide, language: "text" },
  ];

  if (sourcePreview) {
    files.push({
      label: "Source preview",
      code: sourcePreview + (doc.source && doc.source.length > 6000 ? "\n// … truncated" : ""),
      language: "PHP",
    });
  }

  return (
    <DocsShell
      section="dependencies"
      title={entry.name}
      description={`${entry.description} Updated ${formatDependencyDate(entry.updatedAt)}.`}
      eyebrow="oziDependencies / usage guide"
      toc={[
        { id: "quickstart", label: "Quickstart" },
        { id: "functions", label: "Functions" },
        { id: "source", label: "Source" },
      ]}
    >
      <section id="quickstart">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
            {entry.kind}
          </span>
          <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer">
            <code>{entry.path}</code>
          </a>
        </div>
        {entry.warning ? (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            <strong>Compatibility warning:</strong> {entry.warning}
          </div>
        ) : null}
        <p className="mt-5">
          Run the install command, then call the functions from a component file such as
          <code> components/index.php</code>. The CLI records the SHA-256 and wires the
          <code> require</code> into <code>system_config.php</code> for you.
        </p>
        <CodeBlock title={entry.file} files={files} />
      </section>

      <section id="functions">
        <h2>Functions</h2>
        {doc.functions.length > 0 ? (
          <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200">
            <table>
              <thead>
                <tr>
                  <th>Function</th>
                  <th>Signature in source</th>
                </tr>
              </thead>
              <tbody>
                {doc.functions.map((fn) => (
                  <tr key={fn.name}>
                    <td>
                      <code>{fn.name}()</code>
                    </td>
                    <td>
                      <code>{fn.signature}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>
            No top-level function was detected by the doc parser. Open the source file for the full
            implementation.
          </p>
        )}
        {doc.functions.length > 1 ? (
          <p>
            Some dependencies ship a style function and a render function. Call the style function
            first; it prints the <code>&lt;style&gt;</code> block that the markup depends on.
          </p>
        ) : null}
      </section>

      <section id="source">
        <h2>Source</h2>
        <p>
          {doc.live
            ? "The guide and signatures on this page were parsed from the current repository source."
            : "GitHub was unavailable during this build, so the install details come from the bundled catalog."}
        </p>
        <p>
          <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer">
            View {entry.file} on GitHub <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </p>
        <p>
          <Link href="/dependencies">
            <i className="fas fa-arrow-left mr-2" aria-hidden="true"></i>Back to the dependency catalog
          </Link>
        </p>
      </section>
    </DocsShell>
  );
}
