import Link from "next/link";
import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import { siteConfig, widgetCatalog } from "@/lib/site";

export const metadata: Metadata = {
  title: "Components & widgets",
  description: "Catalog of the oziDependency widgets used by the oziScript website and framework.",
};

const installCode = `php ozi widget list
php ozi widget fab install
php ozi audit`;

const registerCode = `<?php
// system_config.php — widget section
require "system_files/widgets/hero_section.php";
require "system_files/widgets/navbar.php";
require "system_files/widgets/cardItems.php";
require "system_files/widgets/fab.php";`;

const callCode = `<?php
// components/index.php
navBarStyle2(bgColor: "#4f46e5", textColor: "white");
navBar2(logo: "oziScript", navContents: [
    "Docs" => linkTo("docs"),
    "APIs" => linkTo("apis"),
]);

heroSection49(
    title: "Learn once, build anywhere.",
    subTitle: "Create web, PWA and native apps with PHP widgets and cores.",
    primaryBtnText: "Get Started",
    secondaryBtnText: "Learn the Basics"
);

cardItemStyle(bgcolor: "white", color: "#0f172a");
cardItem(imgUrl: "/images/feature.png", title: "Widget powered", des: "Call widgets in order.");

fab(icon: "github", href: "https://github.com/datruth14/oziScript");`;

export default function ComponentsPage() {
  return (
    <DocsShell
      section="components"
      title="Components & widgets"
      description="The PHP framework calls real widgets from oziDependencies. This Vercel site uses React ports of the same visual patterns so both surfaces stay in sync."
      toc={[
        { id: "catalog", label: "Widget catalog" },
        { id: "install", label: "Install a widget" },
        { id: "ports", label: "React ports" },
      ]}
    >
      <section id="catalog">
        <h2>Widget catalog</h2>
        <p>
          These are the dependency widgets installed in the framework and mirrored in this site.
          Each signature is taken from the source in{" "}
          <a href={siteConfig.dependencies} target="_blank" rel="noopener noreferrer">
            oziDependencies
          </a>
          . For every published widget and plugin, including release activity and per-file usage
          guides, open the{" "}
          <Link href="/dependencies">live dependency catalog</Link>.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table>
            <thead>
              <tr>
                <th>Widget</th>
                <th>Source file</th>
                <th>Used for</th>
              </tr>
            </thead>
            <tbody>
              {widgetCatalog.map((widget) => (
                <tr key={widget.name}>
                  <td><code>{widget.name}</code></td>
                  <td><code>{widget.file}</code></td>
                  <td>{widget.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong>Not installed:</strong> <code>linkTo.php</code>. It declares a function with the
          same name as the core helper and would cause a fatal redeclaration error.
        </p>
      </section>

      <section id="install">
        <h2>Install a widget</h2>
        <p>
          Widgets are fetched from oziDependencies, saved into <code>system_files/widgets/</code> and
          registered from the widget section of <code>system_config.php</code>. Run{" "}
          <code>php ozi audit</code> afterwards to verify the installation.
        </p>
        <CodeBlock
          title="terminal"
          files={[{ label: "Install", code: installCode, language: "bash" }]}
        />
        <CodeBlock
          title="system_config.php"
          files={[{ label: "Registration", code: registerCode, language: "PHP" }]}
        />
        <p>
          Call style functions before their matching render functions. For example,{" "}
          <code>navBarStyle2()</code> prints the CSS and <code>navBar2()</code> prints the markup.
        </p>
        <CodeBlock
          title="components/index.php"
          files={[{ label: "Calls", code: callCode, language: "PHP" }]}
        />
      </section>

      <section id="ports">
        <h2>React ports</h2>
        <p>
          PHP widgets cannot run inside a Next.js deployment on Vercel. The live documentation site
          therefore ports their patterns into React components with the same names and intent:
        </p>
        <table>
          <thead>
            <tr>
              <th>Dependency widget</th>
              <th>React port</th>
              <th>Where it appears</th>
            </tr>
          </thead>
          <tbody>
            {widgetCatalog.map((widget) => (
              <tr key={widget.port}>
                <td><code>{widget.name}</code></td>
                <td><code>{widget.port}</code></td>
                <td>
                  {widget.port === "OziHero49"
                    ? "Homepage hero"
                    : widget.port === "OziNavbar"
                      ? "Global top navigation and docs dropdown"
                      : widget.port === "OziCardItem"
                        ? "Feature, showcase and community cards"
                        : "Bottom-right GitHub / Get Started action"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          The site also adds documentation-specific pieces the widget repository does not provide —
          code tabs with copy buttons, the docs sidebar, search and the table of contents rail.
        </p>
      </section>
    </DocsShell>
  );
}
