import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import { releaseSnapshot } from "@/lib/updates";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Releases",
  description: "Verified framework snapshots, CI evidence and the release process for oziScript.",
};

export default function ReleasesPage() {
  return (
    <DocsShell
      section="releases"
      title="Releases"
      description="Every oziScript release is tied to a commit, a green CI run and a documented device gate. This page reflects the snapshot also shown on the homepage and /updates."
      toc={[
        { id: "current", label: "Current build" },
        { id: "verification", label: "Verification" },
        { id: "gates", label: "Human gates" },
      ]}
    >
      <section id="current">
        <h2>Current build</h2>
        <table>
          <thead><tr><th>Fact</th><th>Value</th></tr></thead>
          <tbody>
            <tr><td>Snapshot date</td><td>{releaseSnapshot.date}</td></tr>
            <tr><td>Commit</td><td><code>{releaseSnapshot.commit}</code></td></tr>
            <tr><td>CI status</td><td>Green</td></tr>
            <tr><td>Coverage</td><td>{releaseSnapshot.coverage} (80% gate)</td></tr>
            <tr><td>Tests / assertions</td><td>{releaseSnapshot.tests} / {releaseSnapshot.assertions}</td></tr>
            <tr><td>Shipped database</td><td><code>database.sql</code> only</td></tr>
            <tr><td>Default security</td><td>CSRF enabled</td></tr>
          </tbody>
        </table>
        <p>
          The release notes are published by GitHub Actions and deployed to Vercel from{" "}
          <a href={siteConfig.repository} target="_blank" rel="noopener noreferrer">
            datruth14/oziScript
          </a>
          . The public documentation site is a separate Next.js repository that mirrors these facts.
        </p>
      </section>

      <section id="verification">
        <h2>Verification</h2>
        <p>Automated checks run before a build is eligible for release:</p>
        <ul>
          <li>PHP lint across framework files and extensionless screens.</li>
          <li>Helper smoke tests, including pretty URL and widget route checks.</li>
          <li>PHPUnit against in-memory SQLite in CI, with an 80% coverage gate.</li>
          <li>CSRF rejection, rate-limit and error envelope checks.</li>
          <li>HTTP smoke checks for <code>/docs</code>, <code>/components</code> and <code>/updates</code>.</li>
        </ul>
        <p>
          Follow the{" "}
          <a href={releaseSnapshot.links.workflow} target="_blank" rel="noopener noreferrer">
            CI workflow
          </a>{" "}
          or compare the{" "}
          <a href={releaseSnapshot.links.compare} target="_blank" rel="noopener noreferrer">
            release commits
          </a>
          .
        </p>
      </section>

      <section id="gates">
        <h2>Human gates</h2>
        <p>
          <code>php ozi build check [platform] [device-id]</code> validates SDKs, signing config and
          plugins, but it cannot replace a physical-device test. A production tag requires the
          checklist sign-off recorded in the repository docs.
        </p>
        <ul>
          <li>
            <a href={siteConfig.nativeValidation} target="_blank" rel="noopener noreferrer">
              Native build validation guide
            </a>
          </li>
          <li>
            <a href={siteConfig.releaseChecklist} target="_blank" rel="noopener noreferrer">
              Release checklist
            </a>
          </li>
          <li>
            <a href="/updates">Full changelog</a>
          </li>
        </ul>
      </section>
    </DocsShell>
  );
}
