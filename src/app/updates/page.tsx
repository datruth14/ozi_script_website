import type { Metadata } from "next";
import OziHeroModern from "@/components/OziHeroModern";
import { ReleaseChangelog, ReleaseHighlights } from "@/components/ReleaseUpdates";

export const metadata: Metadata = {
  title: "Latest updates | oziScript",
  description:
    "What changed in the latest oziScript framework build: large-app services, security, one database, CI coverage and production release checks.",
};

export default function UpdatesPage() {
  return (
    <>
      <OziHeroModern
        title="What's new in oziScript"
        desc="The latest framework build is large-app ready without changing the simple widget workflow. Here is the release snapshot and everything that shipped to make it production-ready."
        cta="Back to the tour"
        ctaHref="/"
        img="/favicon-32x32.png"
      />
      <ReleaseHighlights />
      <ReleaseChangelog />
    </>
  );
}
