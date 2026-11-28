import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/site/DocsShell";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on oziScript releases, architecture, widgets and native builds.",
};

const posts = [
  {
    date: "28 Nov 2026",
    tag: "Release",
    title: "Large-app services are here",
    body: "PSR-4 autoloading, a container, auth and CSRF landed without changing the widget workflow. The release snapshot is verified at 91.06% coverage.",
    href: "/updates",
  },
  {
    date: "21 Nov 2026",
    tag: "Database",
    title: "One database.sql, safer writes",
    body: "Why the framework ships a single schema, where MySQL settings belong and how reversible migrations protect post-launch changes.",
    href: "/architecture#database",
  },
  {
    date: "14 Nov 2026",
    tag: "Widgets",
    title: "Dependency widgets in practice",
    body: "A walk through heroSection49, navBar2, cardItem and fab — the four oziDependency patterns behind this documentation site.",
    href: "/components",
  },
  {
    date: "07 Nov 2026",
    tag: "Native",
    title: "A pre-flight before the device",
    body: "php ozi build check validates SDKs, signing config and plugins. Physical-device sign-off stays documented as a human release gate.",
    href: "/architecture#native",
  },
];

export default function BlogPage() {
  return (
    <DocsShell
      section="blog"
      title="Blog"
      description="Short, practical notes from the framework repository and the documentation site."
      toc={[{ id: "posts", label: "Posts" }]}
    >
      <section id="posts">
        <h2>Posts</h2>
        <div className="mt-6 space-y-4">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                <span className="text-indigo-600">{post.tag}</span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-400">{post.date}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-950">{post.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{post.body}</p>
              <Link href={post.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
                Read more <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8">
          For the complete, timestamped change list, visit <Link href="/updates">Latest updates</Link>.
        </p>
      </section>
    </DocsShell>
  );
}
