import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contributing",
  description: "Fork, test, lint and document changes to the oziScript framework and website.",
};

const workflowCode = `git clone https://github.com/datruth14/oziScript.git
cd oziScript
git checkout -b fix/my-change

php tests/run.php
bash tests/smoke.sh 3041

git commit -m "fix: describe the change"
git push origin fix/my-change`;

const widgetCode = `php ozi widget list
php ozi widget fab install
php ozi audit

# Widgets live in system_files/widgets/
# Registration lives in system_config.php`;

export default function ContributingPage() {
  return (
    <DocsShell
      section="contributing"
      title="Contributing"
      description="Small, tested changes are easiest to review. Use the same commands CI uses and keep the one-database rule intact."
      toc={[
        { id: "workflow", label: "Workflow" },
        { id: "checks", label: "Checks" },
        { id: "docs", label: "Docs" },
      ]}
    >
      <section id="workflow">
        <h2>Workflow</h2>
        <p>
          Fork the repository, create a focused branch and run the local checks before opening a
          pull request. Keep commits scoped to one behaviour so the release notes stay readable.
        </p>
        <CodeBlock
          title="terminal"
          files={[{ label: "Framework", code: workflowCode, language: "bash" }]}
        />
        <p>
          Widget contributions belong in{" "}
          <a href={siteConfig.dependencies} target="_blank" rel="noopener noreferrer">
            oziDependencies
          </a>
          . Do not install a widget that redeclares a core function such as <code>linkTo()</code>.
        </p>
        <CodeBlock
          title="Widgets"
          files={[{ label: "ozi CLI", code: widgetCode, language: "bash" }]}
        />
      </section>

      <section id="checks">
        <h2>Checks</h2>
        <ul>
          <li>Lint every PHP file, including extensionless screens.</li>
          <li>Run <code>php tests/run.php</code> and <code>bash tests/smoke.sh 3041</code>.</li>
          <li>Maintain at least 80% coverage; CI currently reports 91.06%.</li>
          <li>Keep <code>database.sql</code> as the only shipped database file.</li>
          <li>Keep secrets in <code>.env</code>, never in <code>db_config.php</code> commits.</li>
        </ul>
        <p>
          CI runs PHPUnit against in-memory SQLite. The local sandbox may lack <code>pdo_sqlite</code>
          , so those helper tests skip locally but run fully in GitHub Actions.
        </p>
      </section>

      <section id="docs">
        <h2>Docs</h2>
        <p>
          Framework changes should update the README or the docs under <code>docs/</code>. Website
          changes should update this Next.js repository; both repositories are deployed through
          GitHub so the live site reflects the merged result.
        </p>
        <p>
          Native changes also require a note in{" "}
          <a href={siteConfig.nativeValidation} target="_blank" rel="noopener noreferrer">
            native-build-validation.md
          </a>{" "}
          and the{" "}
          <a href={siteConfig.releaseChecklist} target="_blank" rel="noopener noreferrer">
            release checklist
          </a>
          .
        </p>
      </section>
    </DocsShell>
  );
}
