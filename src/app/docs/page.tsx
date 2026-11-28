import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Start with oziScript: screens, routing, widgets, cores, CLI and tests.",
};

const toc = [
  { id: "quickstart", label: "Quickstart" },
  { id: "routing", label: "Routing & screens" },
  { id: "widgets", label: "Widgets" },
  { id: "cli", label: "ozi CLI" },
  { id: "configuration", label: "Configuration" },
  { id: "testing", label: "Testing" },
];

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
