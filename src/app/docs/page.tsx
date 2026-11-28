import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Start with oziScript: screens, routing, widgets, cores, CLI and tests.",
};

const toc = [
  { id: "installation", label: "Installation guide" },
  { id: "quickstart", label: "Quickstart" },
  { id: "routing", label: "Routing & screens" },
  { id: "widgets", label: "Widgets" },
  { id: "cli", label: "ozi CLI" },
  { id: "configuration", label: "Configuration" },
  { id: "testing", label: "Testing" },
];

const installComposerCode = `composer create-project ozi/ozi_script projectName
cd projectName`;

const installGitCode = `git clone https://github.com/datruth14/oziScript.git projectName
cd projectName
composer install`;

const envCreateCode = `cp .env.example .env
# then edit .env for your machine`;

const envExampleCode = `DB_DRIVER=sqlite
DB_FILE=database.sql
APP_SERVER_URL=http://localhost:3000
CSRF_ENABLED=true
RATE_LIMIT_ENABLED=true`;

const serveCode = `php ozi serve 3000
# open http://localhost:3000`;

const verifyCode = `php ozi build check
php tests/run.php
# GET http://localhost:3000/api/ping`;

const dependencyCode = `php ozi widget list
php ozi widget fab install
php ozi plugin carbon install
php ozi audit`;

const quickstartCode = `php ozi screen about create
# creates:
#   screens/about
#   view.php entry
#   components/about.php`;

const componentCode = `<?php
// components/about.php
ozi_nav_simple(
    brand: "My App",
    links: ["Home" => linkTo("homepage")]
);

ozi_hero_modern(
    title: "About oziScript",
    desc: "One component, many targets."
);

ozi_footer_clean(copyright: "My App");`;

const routeCode = `// Link
echo linkTo("about&&productId=123"); // /about/productId/123

// Destination component
echo $_GET["productId"];             // 123`;

const widgetCode = `<?php
// Installed from oziDependencies
cardItemStyle(bgcolor: "white", color: "#0f172a");
cardItem(
    imgUrl: "/images/feature.png",
    title: "Widget powered",
    des: "Call installed widgets in order."
);

fab(icon: "github", href: "https://github.com/datruth14/oziScript");`;

export default function DocsPage() {
  return (
    <DocsShell
      section="docs"
      title="Documentation"
      description="oziScript keeps a tiny surface for pages and a strong foundation underneath. Start here to understand the pieces and how they fit together."
      toc={toc}
    >
      <section id="installation">
        <h2>Installation guide</h2>
        <p>
          Install oziScript, configure one database, start the local server and verify that the
          framework is ready. These are the same steps used to build the PHP oziScript app.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          <a href="#installation-requirements">Requirements</a>
          <span className="text-slate-300">/</span>
          <a href="#installation-install">Install</a>
          <span className="text-slate-300">/</span>
          <a href="#installation-configure">Configure</a>
          <span className="text-slate-300">/</span>
          <a href="#installation-serve">Run locally</a>
          <span className="text-slate-300">/</span>
          <a href="#installation-verify">Verify</a>
          <span className="text-slate-300">/</span>
          <a href="#installation-deploy">Deploy</a>
        </div>

        <h3 id="installation-requirements">1. Requirements</h3>
        <div className="ozi-scrollbar w-full max-w-full overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Need</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>PHP 8.1+</code></td>
                <td>CI validates PHP 8.3. Enable <code>json</code> and <code>openssl</code>; add <code>mbstring</code> plus <code>pdo_sqlite</code> or <code>pdo_mysql</code> for database helpers.</td>
              </tr>
              <tr>
                <td><code>Composer</code></td>
                <td>Used by <code>composer create-project</code> and the PHPUnit dev tools. A manual Git checkout also works.</td>
              </tr>
              <tr>
                <td>Pretty URLs</td>
                <td>Apache needs <code>mod_rewrite</code> and <code>AllowOverride All</code>. The bundled <code>.htaccess</code> sends unknown paths to <code>index.php</code>.</td>
              </tr>
              <tr>
                <td>One database</td>
                <td>SQLite ships as <code>database.sql</code>. MySQL works by switching <code>DB_DRIVER</code> and supplying credentials.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 id="installation-install">2. Install the framework</h3>
        <p>Choose Composer for the fastest setup, or clone the repository to work from source.</p>
        <CodeBlock
          title="Install oziScript"
          files={[
            { label: "Composer", code: installComposerCode, language: "bash" },
            { label: "Git clone", code: installGitCode, language: "bash" },
          ]}
        />

        <h3 id="installation-configure">3. Configure your app</h3>
        <p>
          Copy the example environment file and adjust it for your machine. Defaults live in{" "}
          <code>system_files/config/*.php</code>; <code>.env</code> is gitignored and holds only local
          values.
        </p>
        <CodeBlock
          title="Environment"
          files={[
            { label: "terminal", code: envCreateCode, language: "bash" },
            { label: ".env", code: envExampleCode, language: "dotenv" },
          ]}
        />
        <p>
          Keep <code>database.sql</code> as the only shipped database. For MySQL, set{" "}
          <code>DB_DRIVER=mysql</code> and provide <code>DB_HOST</code>, <code>DB_NAME</code>,{" "}
          <code>DB_USER</code> and <code>DB_PASS</code>. The <code>ozi_db_*()</code> helpers stay the
          same in both modes.
        </p>

        <h3 id="installation-serve">4. Run it locally</h3>
        <p>The CLI starts PHP&apos;s built-in server with pretty-URL routing already wired.</p>
        <CodeBlock
          title="Shell"
          files={[{ label: "Serve", code: serveCode, language: "bash" }]}
        />

        <h3 id="installation-verify">5. Verify the install</h3>
        <p>Run the checks and smoke tests, then load the docs and API endpoints in a browser.</p>
        <CodeBlock
          title="Shell"
          files={[{ label: "Verify", code: verifyCode, language: "bash" }]}
        />
        <ul>
          <li><code>/</code> — homepage with widgets and cores.</li>
          <li><code>/docs</code> — documentation shell.</li>
          <li><code>/api/ping</code> — JSON response confirming the API layer works.</li>
        </ul>

        <h3 id="installation-dependencies">6. Install widgets and plugins</h3>
        <p>
          Dependencies come from the{" "}
          <a href={siteConfig.dependencies} target="_blank" rel="noopener noreferrer">
            oziDependencies repository
          </a>
          . The CLI copies files, registers them in <code>system_config.php</code>, and fingerprints
          them for <code>php ozi audit</code>.
        </p>
        <CodeBlock
          title="Shell"
          files={[{ label: "Dependencies", code: dependencyCode, language: "bash" }]}
        />
        <p>
          Do not install <code>linkTo.php</code> into oziScript: it redeclares the core{" "}
          <code>linkTo()</code> helper. Browse the{" "}
          <a href={siteConfig.dependencies} target="_blank" rel="noopener noreferrer">
            dependency catalog on GitHub
          </a>{" "}
          for per-widget usage notes.
        </p>

        <h3 id="installation-deploy">7. Deploy to a web server</h3>
        <ul>
          <li>Point the document root at the project root and keep <code>index.php</code> as the front controller.</li>
          <li>Enable <code>mod_rewrite</code> and allow <code>.htaccess</code> overrides so pretty URLs resolve.</li>
          <li>Make <code>system_files/cache/</code> and <code>system_files/logs/</code> writable by the web server.</li>
          <li>Keep <code>.env</code> gitignored, set <code>APP_SERVER_URL</code> to your HTTPS URL, and never commit secrets.</li>
          <li>Run <code>php ozi build check</code> before release; native targets still require physical-device validation.</li>
        </ul>

        <h3 id="installation-troubleshooting">Troubleshooting</h3>
        <div className="ozi-scrollbar w-full max-w-full overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Symptom</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pretty URLs return 404</td>
                <td>Enable <code>mod_rewrite</code> and <code>AllowOverride All</code>, or use <code>php ozi serve</code> locally.</td>
              </tr>
              <tr>
                <td>Database connection fails</td>
                <td>Check <code>DB_DRIVER</code>/<code>DB_FILE</code> in <code>.env</code> and confirm <code>pdo_sqlite</code> or <code>pdo_mysql</code> is enabled.</td>
              </tr>
              <tr>
                <td>Widget function not found</td>
                <td>Confirm the dependency is required in <code>system_config.php</code>, then run <code>php ozi audit</code>.</td>
              </tr>
              <tr>
                <td>CSRF or API origin errors</td>
                <td>Set <code>APP_SERVER_URL</code> and, only if needed, <code>API_ALLOWED_ORIGINS</code> in <code>.env</code>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="quickstart">
        <h2>Quickstart</h2>
        <p>
          A page is assembled from four small pieces: a pretty URL, a screen file, a view function
          and a component. The CLI creates the wiring so you can focus on the UI and the core logic.
        </p>
        <CodeBlock
          title="terminal"
          files={[{ label: "Create a screen", code: quickstartCode, language: "bash" }]}
        />
        <p>
          Open <code>components/about.php</code> and assemble widgets. No framework-specific markup
          is required — a component is ordinary PHP that prints HTML.
        </p>
        <CodeBlock
          title="components/about.php"
          files={[{ label: "PHP", code: componentCode, language: "PHP" }]}
        />
        <p>
          Visit <code>/about</code> in the browser. The same component can later be served to a PWA
          or a native shell without rewriting the view.
        </p>
      </section>

      <section id="routing">
        <h2>Routing & screens</h2>
        <p>
          The router resolves the first path segment as the screen name. Anything after it becomes a
          key/value pair in <code>$_GET</code>. This makes links readable and shareable while keeping
          the screen API small.
        </p>
        <table>
          <thead>
            <tr>
              <th>Piece</th>
              <th>Responsibility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>/about/productId/123</code></td>
              <td>The pretty URL requested by the browser.</td>
            </tr>
            <tr>
              <td><code>screens/about</code></td>
              <td>Extensionless file that calls <code>about()</code>.</td>
            </tr>
            <tr>
              <td><code>view.php</code></td>
              <td>Maps the screen name to its view function.</td>
            </tr>
            <tr>
              <td><code>components/about.php</code></td>
              <td>Prints widgets and application-specific markup.</td>
            </tr>
          </tbody>
        </table>
        <CodeBlock
          title="Pretty URLs"
          files={[{ label: "PHP", code: routeCode, language: "PHP" }]}
        />
        <p>
          <code>ozi_core_require_screen()</code> remains supported for apps that load screens from
          core hooks; it follows the same route-to-view convention.
        </p>
      </section>

      <section id="widgets">
        <h2>Widgets</h2>
        <p>
          Stock helpers such as <code>ozi_hero_modern()</code>, <code>ozi_nav_simple()</code> and{" "}
          <code>ozi_footer_clean()</code> are available without installation. Additional widgets
          come from the community{" "}
          <a href={siteConfig.dependencies} target="_blank" rel="noopener noreferrer">
            oziDependencies repository
          </a>
          .
        </p>
        <CodeBlock
          title="Installed dependency widgets"
          files={[{ label: "PHP", code: widgetCode, language: "PHP" }]}
        />
        <p>
          Registered widgets live in <code>system_files/widgets/</code> and are required from the
          widget section of <code>system_config.php</code>. Avoid installing <code>linkTo.php</code>
          because it collides with the core <code>linkTo()</code> helper.
        </p>
        <p>
          <a href="/components">Browse the widget catalog</a> for the exact functions used by this
          site, including their React ports.
        </p>
      </section>

      <section id="cli">
        <h2>ozi CLI</h2>
        <p>
          The CLI is the fastest path through repetitive work. It can scaffold screens, install
          widgets, audit the project and run native build pre-flight checks.
        </p>
        <table>
          <thead>
            <tr>
              <th>Command</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>php ozi screen NAME create</code></td><td>Creates the screen, view entry and component.</td></tr>
            <tr><td><code>php ozi widget list</code></td><td>Lists installable dependency widgets.</td></tr>
            <tr><td><code>php ozi widget NAME install</code></td><td>Copies a widget and registers it.</td></tr>
            <tr><td><code>php ozi audit</code></td><td>Checks routes, widgets, config and database defaults.</td></tr>
            <tr><td><code>php ozi build check [platform] [device-id]</code></td><td>Validates native build tooling and config.</td></tr>
          </tbody>
        </table>
      </section>

      <section id="configuration">
        <h2>Configuration</h2>
        <p>
          App-wide settings live under <code>system_files/config/</code>. The sidebar can be enabled
          globally when you want the classic app shell, or disabled when a screen supplies its own
          docs-style navigation, as this website does.
        </p>
        <ul>
          <li><code>app.php</code> — brand, screen shell, sidebar links.</li>
          <li><code>db_config.php</code> — MySQL connection settings with <code>.env</code> overrides.</li>
          <li><code>system_config.php</code> — core files, widget registrations and plugin loading.</li>
        </ul>
        <p>
          Never commit credentials. Keep secrets in environment variables, and ship only{" "}
          <code>database.sql</code> as the default schema.
        </p>
      </section>

      <section id="testing">
        <h2>Testing</h2>
        <p>
          Framework tests run with <code>php tests/run.php</code> locally and through GitHub Actions
          on every push. PHPUnit covers <code>src/</code> against in-memory SQLite in CI; the coverage
          gate is 80%. Smoke tests exercise real HTTP routes including <code>/docs</code>,{" "}
          <code>/components</code> and <code>/updates</code>.
        </p>
        <p>
          See <a href="/releases">Releases</a> for the current verified numbers and{" "}
          <a href="/contributing">Contributing</a> before opening a pull request.
        </p>
      </section>
    </DocsShell>
  );
}
