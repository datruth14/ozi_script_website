import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";
import { widgetCatalog } from "@/lib/site";

export const metadata: Metadata = {
  title: "Widgets quick reference",
  description: "Install and call oziDependency widgets from a component.",
};

const installCode = `php ozi widget list
php ozi widget fab install
php ozi audit`;

const callCode = `<?php
navBarStyle2(bgColor: "#4f46e5", textColor: "white");
navBar2(logo: "oziScript", navContents: ["Docs" => linkTo("docs")]);

heroSection49(
    title: "Learn once, build anywhere.",
    subTitle: "Create web, PWA and native apps with PHP widgets and cores."
);

cardItemStyle(bgcolor: "white", color: "#0f172a");
cardItem(imgUrl: "/images/feature.png", title: "Widget powered", des: "Call widgets in order.");

fab(icon: "github", href: "https://github.com/datruth14/oziScript");`;

export default function WidgetPage() {
  return (
    <DocsShell
      section="widget"
      title="Widgets quick reference"
      description="Install an oziDependency widget, register it once, then call its style function and render function from a component."
      toc={[
        { id: "install", label: "Install" },
        { id: "catalog", label: "Catalog" },
      ]}
    >
      <section id="install">
        <h2>Install</h2>
        <p>
          Use the CLI to list and install widgets. Registration in <code>system_config.php</code> is
          automatic; <code>php ozi audit</code> verifies the result.
        </p>
        <CodeBlock
          title="terminal"
          files={[{ label: "Install", code: installCode, language: "bash" }]}
        />
        <CodeBlock
          title="components/index.php"
          files={[{ label: "Calls", code: callCode, language: "PHP" }]}
        />
      </section>

      <section id="catalog">
        <h2>Catalog</h2>
        <p>
          The full signatures, source files and React ports are documented in the{" "}
          <Link href="/components#catalog">widget catalog</Link>. For a live list of every
          published widget and plugin with generated usage guides, use the{" "}
          <Link href="/dependencies">dependency catalog</Link>. Do not install{" "}
          <code>linkTo.php</code>; it collides with the core <code>linkTo()</code> helper.
        </p>
        <ul>
          {widgetCatalog.map((widget) => (
            <li key={widget.name}>
              <code>{widget.name}</code> — {widget.description}
            </li>
          ))}
        </ul>
      </section>
    </DocsShell>
  );
}
