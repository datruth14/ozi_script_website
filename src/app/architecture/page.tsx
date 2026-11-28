import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import { releaseSnapshot, } from "@/lib/updates";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Architecture",
  description: "Request lifecycle, cores, PSR-4 autoloading, services, database rules and native builds.",
};

const lifecycleCode = `/about/productId/123
        │
        ▼
ScreenRouter → screens/about
        │
        ▼
view.php → about()
        │
        ▼
components/about.php → widgets + cores
        │
        ▼
HTML / JSON / device bridge`;

const autoloadCode = `<?php
// Dependency-free PSR-4 loader: Ozi\\ → src/
require "system_files/loaders/psr4.php";

// Composer mapping is also supported
// "Ozi\\": "src/"

$user = ozi_service(\`Ozi\\Auth\\UserRepository\`);`;

const serviceCode = `<?php
$auth = ozi_auth();

if ($auth->check("admin")) {
    $report = ozi_service(\`Ozi\\Reports\\Builder\`)->build();
    api_response($report);
}`;

const dbCode = `<?php
// Compatibility shim: still global and auto-loaded
$rows = ozi_db_all("SELECT * FROM users WHERE active = :active", [
    "active" => 1,
]);

// New code can use the manager or container service
$db = ozi_service(\`Ozi\\Database\\Manager\`);`;

const migrationCode = `$ php ozi migration create add_user_index
$ php ozi migration up
$ php ozi migration down --step=1

# Transactions are wrapped automatically; a failed
# migration rolls back to the previous schema.`;

const nativeCode = `$ php ozi build check android DEVICE_ID
$ php ozi build check ios DEVICE_ID

# Automated pre-flight: SDKs, signing config, plugins
# Human gate: physical-device sign-off before tagging`;

const toc = [
  { id: "lifecycle", label: "Request lifecycle" },
  { id: "cores", label: "Cores" },
  { id: "autoloading", label: "PSR-4 autoloading" },
  { id: "services", label: "Services & auth" },
  { id: "database", label: "Database" },
  { id: "migrations", label: "Migrations" },
  { id: "native", label: "Native builds" },
];

export default function ArchitecturePage() {
  return (
    <DocsShell
      section="architecture"
      title="Architecture"
      description="Small page surface, protected cores, PSR-4 services, one database and explicit release gates. oziScript is designed to grow without abandoning the simple widget workflow."
      toc={toc}
    >
      <section id="lifecycle">
        <h2>Request lifecycle</h2>
        <p>
          The router resolves the screen, the view function loads a component, and the component
          prints widgets. Business logic lives one layer below in cores, never in the screen file.
        </p>
        <CodeBlock
          title="Request flow"
          files={[{ label: "Flow", code: lifecycleCode, language: "text" }]}
        />
      </section>

      <section id="cores">
        <h2>Cores</h2>
        <p>
          Everything under <code>/cores</code> is server-side logic: API handlers, backend calls,
          services, database helpers and release tooling. Nginx deny rules block direct document
          access, and the front controller guard prevents accidental exposure.
        </p>
        <table>
          <thead>
            <tr><th>Directory</th><th>Purpose</th></tr>
          </thead>
          <tbody>
            <tr><td><code>cores/api/</code></td><td>JSON endpoints served at <code>/api/*</code>.</td></tr>
            <tr><td><code>cores/bk/</code></td><td>Backend cores called from components.</td></tr>
            <tr><td><code>cores/services/</code></td><td>Reusable application services.</td></tr>
            <tr><td><code>cores/tools/</code></td><td>Build, audit and migration commands.</td></tr>
          </tbody>
        </table>
      </section>

      <section id="autoloading">
        <h2>PSR-4 autoloading</h2>
        <p>
          The <code>Ozi\\</code> namespace maps to <code>src/</code> through a dependency-free loader.
          Composer users get the same mapping automatically. This lets large apps organise classes
          without adding a runtime dependency.
        </p>
        <CodeBlock
          title="Autoloading"
          files={[{ label: "PHP", code: autoloadCode, language: "PHP" }]}
        />
      </section>

      <section id="services">
        <h2>Services & auth</h2>
        <p>
          The container and service helpers give larger apps a clean place for behaviour. Auth is a
          service with role checks, while CSRF and rate limiting guard writes and sensitive reads.
        </p>
        <CodeBlock
          title="Services"
          files={[{ label: "PHP", code: serviceCode, language: "PHP" }]}
        />
        <p>
          See <a href="/apis#security">Security helpers</a> for route-level usage.
        </p>
      </section>

      <section id="database">
        <h2>Database</h2>
        <p>
          One rule matters: <strong>only <code>database.sql</code> ships</strong>. There is no committed{" "}
          <code>database.json</code>, <code>database.mysql.sql</code> or{" "}
          <code>database.sqlite</code>. MySQL settings stay in{" "}
          <code>system_files/config/db_config.php</code> with <code>.env</code> overrides.
        </p>
        <CodeBlock
          title="Database helpers"
          files={[{ label: "PHP", code: dbCode, language: "PHP" }]}
        />
        <p>
          The global <code>ozi_db_*()</code> helpers remain auto-loaded compatibility shims. New
          code may use <code>Ozi\\Database\\Manager</code> or the container service.
        </p>
      </section>

      <section id="migrations">
        <h2>Migrations</h2>
        <p>
          Post-launch schema changes use reversible migrations wrapped in transactions. A failed
          migration rolls back cleanly so a deployment never leaves a half-applied schema.
        </p>
        <CodeBlock
          title="terminal"
          files={[{ label: "Migrations", code: migrationCode, language: "bash" }]}
        />
      </section>

      <section id="native">
        <h2>Native builds</h2>
        <p>
          Native validation starts with <code>php ozi build check [platform] [device-id]</code>. It
          checks SDKs, signing configuration and plugins before a build is attempted. Physical-device
          sign-off remains a human release gate because the sandbox cannot test real hardware.
        </p>
        <CodeBlock
          title="Native pre-flight"
          files={[{ label: "bash", code: nativeCode, language: "bash" }]}
        />
        <p>
          Read the{" "}
          <a href={siteConfig.nativeValidation} target="_blank" rel="noopener noreferrer">
            native build validation guide
          </a>{" "}
          and the{" "}
          <a href={siteConfig.releaseChecklist} target="_blank" rel="noopener noreferrer">
            release checklist
          </a>
          . The current automated snapshot is {releaseSnapshot.commit} with{" "}
          {releaseSnapshot.coverage} coverage.
        </p>
      </section>
    </DocsShell>
  );
}
