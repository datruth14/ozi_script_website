import type { Metadata } from "next";
import DocsShell from "@/components/site/DocsShell";
import OziCardItem from "@/components/site/OziCardItem";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Showcase",
  description: "Patterns teams build with oziScript: dashboards, portals, PWAs and hybrid apps.",
};

const examples = [
  {
    icon: "fas fa-chart-pie",
    title: "Operations dashboards",
    description:
      "A component calls protected /bk/* cores, renders cards and tables with dependency widgets, and reads live status through OziDevice.",
    href: "/apis#backend",
  },
  {
    icon: "fas fa-newspaper",
    title: "Content portals",
    description:
      "Pretty URLs map clean screen names to view functions; one database.sql keeps the content schema portable across environments.",
    href: "/docs#routing",
  },
  {
    icon: "fas fa-wifi",
    title: "Field-service PWAs",
    description:
      "Cache-backed sessions and the device bridge let teams ship offline-friendly interfaces that still call the same JSON APIs.",
    href: "/apis#device",
  },
  {
    icon: "fas fa-mobile-alt",
    title: "Hybrid native apps",
    description:
      "Capacitor or Electron shells reuse the same components, while php ozi build check validates native config before release.",
    href: "/architecture#native",
  },
];

export default function ShowcasePage() {
  return (
    <DocsShell
      section="showcase"
      title="Showcase"
      description="oziScript is built for teams that want one PHP workflow across several targets. These are the patterns the framework is designed to support."
      toc={[
        { id: "patterns", label: "Patterns" },
        { id: "anatomy", label: "Anatomy of a page" },
      ]}
    >
      <section id="patterns">
        <h2>Patterns</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {examples.map((example) => (
            <OziCardItem key={example.title} {...example} eyebrow="Pattern" />
          ))}
        </div>
      </section>

      <section id="anatomy">
        <h2>Anatomy of a page</h2>
        <p>
          Every example starts the same way: a route selects a screen, a view function selects a
          component, and the component prints widgets. As the app grows, cores absorb complexity
          without changing the page surface.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          <div className="grid gap-px bg-slate-200 sm:grid-cols-4">
            {["URL", "Screen", "View", "Component"].map((step, index) => (
              <div key={step} className="bg-white p-5">
                <span className="text-xs font-bold text-indigo-600">0{index + 1}</span>
                <p className="mt-2 font-bold text-slate-900">{step}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {[
                    "Readable path with optional parameters.",
                    "Tiny extensionless file.",
                    "Registered in view.php.",
                    "Widgets plus app markup.",
                  ][index]}
                </p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6">
          Want to add your project? Open an issue in the{" "}
          <Link href="/community">community</Link> with the stack you used and the widgets you
          installed.
        </p>
      </section>
    </DocsShell>
  );
}
