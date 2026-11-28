import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/site/DocsShell";
import CodeBlock from "@/components/site/CodeBlock";

export const metadata: Metadata = {
  title: "APIs & device bridge",
  description: "Backend calls, JSON endpoints, OziDevice, CSRF, rate limits and error envelopes.",
};

const backendCode = `<?php
// components/dashboard.php
$profile = call_bk_request("profile", [
    "userId" => ozi_auth()->id(),
]);

ozi_hero_modern(
    title: "Welcome back",
    desc: $profile["message"]
);`;

const apiCode = `<?php
// cores/api/status.php
api_require_method("GET", "POST");
api_response([
    "status" => "ok",
    "name"   => ozi_app_config("name"),
]);

// Available at /api/status`;

const deviceCode = `// Same bridge on web, PWA, Electron, Capacitor and native
const platform = await OziDevice.getPlatform();
const online = await OziDevice.isOnline();
const battery = await OziDevice.getBattery();

await OziDevice.setBarColor("#4f46e5");`;

const securityCode = `<?php
// /bk/* route
csrf_verify();
rate_limit("bk:profile", 60, 60);

if (!ozi_auth()->check("member")) {
    api_error(403, "Forbidden", "MEMBER_REQUIRED");
}

// /api/* route
api_require_method("POST");
csrf_verify();
rate_limit("api:write", 30, 60);`;

const errorCode = `{
  "ok": false,
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Check the submitted fields.",
    "fields": {
      "email": "A valid email is required."
    }
  },
  "requestId": "01JQ7H4Z8K2M"
}`;

export default function ApisPage() {
  return (
    <DocsShell
      section="apis"
      title="APIs & device bridge"
      description="Cores stay on the server. Components call them through backend helpers, native apps call JSON endpoints, and every target uses one OziDevice interface."
      toc={[
        { id: "backend", label: "Backend calls" },
        { id: "json", label: "JSON APIs" },
        { id: "device", label: "Device bridge" },
        { id: "security", label: "Security" },
        { id: "errors", label: "Error envelopes" },
      ]}
    >
      <section id="backend">
        <h2>Backend calls</h2>
        <p>
          <code>call_bk_request()</code> invokes a core and returns its data without exposing the
          core file to the browser. Components stay declarative while business logic remains in{" "}
          <code>/cores</code>.
        </p>
        <CodeBlock
          title="Component → core"
          files={[{ label: "PHP", code: backendCode, language: "PHP" }]}
        />
        <p>
          Cores are protected by Nginx deny rules and the front-controller guard. Direct URL access
          to a core file is not part of the public surface.
        </p>
      </section>

      <section id="json">
        <h2>JSON APIs</h2>
        <p>
          Any file under <code>cores/api/</code> becomes a raw endpoint at{" "}
          <code>/api/&lt;name&gt;</code>. The same endpoint serves this website, native apps and
          scripts. Use <code>api_require_method()</code> and <code>api_response()</code> to keep
          responses consistent.
        </p>
        <CodeBlock
          title="cores/api/status.php"
          files={[{ label: "PHP", code: apiCode, language: "PHP" }]}
        />
        <p>
          Try the live <a href="/api/ping">/api/ping</a> endpoint from the{" "}
          <Link href="/#native">homepage demo</Link>.
        </p>
      </section>

      <section id="device">
        <h2>Device bridge</h2>
        <p>
          <code>OziDevice</code> is available on every rendered target. It normalises platform
          detection, connectivity, battery status and appearance hooks behind one small JavaScript
          API.
        </p>
        <CodeBlock
          title="app.js"
          files={[{ label: "JavaScript", code: deviceCode, language: "JavaScript" }]}
        />
        <p>
          The framework also exposes server-side helpers for request metadata, allowing a component
          to adapt its first render before hydration.
        </p>
      </section>

      <section id="security">
        <h2>Security</h2>
        <p>
          Auth and roles, CSRF verification, per-IP rate limits and cache-backed sessions are
          first-class helpers for both <code>/bk/*</code> and <code>/api/*</code> routes.
        </p>
        <CodeBlock
          title="Protected routes"
          files={[{ label: "PHP", code: securityCode, language: "PHP" }]}
        />
        <ul>
          <li><code>ozi_auth()</code> exposes the current user, roles and <code>check()</code>.</li>
          <li><code>csrf_verify()</code> rejects missing or invalid tokens.</li>
          <li><code>rate_limit()</code> accepts a bucket name, request count and window in seconds.</li>
          <li>Sessions are cache-backed so they work across multiple app instances.</li>
        </ul>
      </section>

      <section id="errors">
        <h2>Error envelopes</h2>
        <p>
          Failures return a structured JSON envelope rather than raw stack traces. Include a stable
          code, a human message, optional field details and a request ID for logs.
        </p>
        <CodeBlock
          title="Error response"
          files={[{ label: "JSON", code: errorCode, language: "application/json" }]}
        />
        <p>
          Structured logging uses the same request ID, making it possible to trace a native client
          failure back to the core that produced it.
        </p>
      </section>
    </DocsShell>
  );
}
