import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import OziCardItem from "@/components/site/OziCardItem";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community",
  description: "Repositories, issues, CI and the oziDependencies project behind oziScript.",
};

const links = [
  {
    icon: "fab fa-github",
    title: "Framework repository",
    description: "Source, releases, tests and documentation for datruth14/oziScript.",
    href: siteConfig.repository,
  },
  {
    icon: "fas fa-circle-dot",
    title: "Issues",
    description: "Report bugs, request widgets and discuss framework changes in the open.",
    href: siteConfig.issues,
  },
  {
    icon: "fas fa-boxes-stacked",
    title: "oziDependencies",
    description: "The community repository that supplies the installable PHP widgets.",
    href: siteConfig.dependencies,
  },
  {
    icon: "fas fa-circle-check",
    title: "CI workflow",
    description: "See the exact checks that gate a release, including the coverage threshold.",
    href: siteConfig.ci,
  },
];

export default function CommunityPage() {
  return (
    <DocsShell
      section="community"
      title="Community"
      description="oziScript is maintained in public. Everything you need to follow, ask and contribute lives in GitHub."
      toc={[{ id: "places", label: "Places" }, { id: "etiquette", label: "How to ask" }]}
    >
      <section id="places">
        <h2>Places</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <OziCardItem key={link.href} {...link} external eyebrow="GitHub" />
          ))}
        </div>
      </section>

      <section id="etiquette">
        <h2>How to ask</h2>
        <p>
          Include the framework commit, PHP version, the screen path and the widget or core involved.
          A small reproduction helps maintainers verify the issue against the same CI checks that
          run on every push.
        </p>
        <ul>
          <li>Check the <a href="/updates">updates page</a> to confirm the behaviour on the current snapshot.</li>
          <li>Search existing issues before opening a new one.</li>
          <li>For widget bugs, open the issue against oziDependencies instead.</li>
          <li>Never paste secrets, database credentials or .env contents.</li>
        </ul>
      </section>
    </DocsShell>
  );
}
