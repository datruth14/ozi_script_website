/**
 * Live catalog bridge to datruth14/oziDependencies.
 *
 * The Vercel site cannot execute PHP widgets, but it can read the repository
 * that ships them. GitHub responses are cached by Next.js for one hour and
 * every fetch has a static fallback so builds still succeed if GitHub is
 * unavailable or rate-limited.
 */

export type DependencyKind = "widget" | "plugin";

export type DependencyCommit = {
  sha: string;
  url: string;
  message: string;
  date: string;
};

export type DependencyEntry = {
  slug: string;
  kind: DependencyKind;
  name: string;
  file: string;
  path: string;
  sourcePath: string;
  sourceUrl: string;
  rawUrl: string;
  installCommand: string;
  cliName: string;
  description: string;
  warning?: string;
  updatedAt?: string;
  latestCommit?: DependencyCommit;
};

export type DependencyIndex = {
  entries: DependencyEntry[];
  live: boolean;
};

export type DependencyDoc = {
  entry: DependencyEntry;
  guide: string;
  functions: Array<{ name: string; signature: string }>;
  usage: string;
  source: string | null;
  live: boolean;
};

type TreeItem = { path: string; type: string };

type ApiCommit = {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { date: string };
  };
};

const REPO = {
  owner: "datruth14",
  name: "oziDependencies",
  branch: "main",
};

const API = `https://api.github.com/repos/${REPO.owner}/${REPO.name}`;
const RAW = `https://raw.githubusercontent.com/${REPO.owner}/${REPO.name}/${REPO.branch}`;
const REPO_URL = `https://github.com/${REPO.owner}/${REPO.name}`;
const REVALIDATE_SECONDS = 3600;

function slugify(value: string): string {
  return value
    .replace(/\.php$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

type FallbackEntry = {
  slug: string;
  cliName: string;
  file: string;
  name: string;
  description: string;
  warning?: string;
};

const widgetFallback: FallbackEntry[] = [
  {
    slug: "carditems",
    cliName: "cardItems",
    file: "cardItems.php",
    name: "cardItemStyle() + cardItem()",
    description: "Bootstrap-style image cards for feature and catalog grids.",
  },
  {
    slug: "fab",
    cliName: "fab",
    file: "fab.php",
    name: "fab()",
    description: "Fixed circular action button for a primary destination.",
  },
  {
    slug: "hero-section",
    cliName: "hero_section",
    file: "hero_section.php",
    name: "heroSection1() … heroSection50()",
    description: "Reusable hero sections with gradients, images and calls to action.",
  },
  {
    slug: "linkto",
    cliName: "linkTo",
    file: "linkTo.php",
    name: "linkTo()",
    description: "Legacy pretty-URL helper from the dependency repo.",
    warning:
      "Do not install in oziScript: it redeclares the framework's core linkTo() helper and causes a fatal error.",
  },
  {
    slug: "modal",
    cliName: "modal",
    file: "modal.php",
    name: "modal()",
    description: "Reusable modal dialog markup and controls.",
  },
  {
    slug: "navbar",
    cliName: "navbar",
    file: "navbar.php",
    name: "navBarStyle() + navBar()",
    description: "Responsive navigation styles and markup, including navBarStyle2().",
  },
  {
    slug: "qrcode",
    cliName: "qrcode",
    file: "qrcode.php",
    name: "qrcode()",
    description: "Generate and render a QR code from a widget call.",
  },
  {
    slug: "quick-alert",
    cliName: "quick_alert",
    file: "quick_alert.php",
    name: "quick_alert()",
    description: "Lightweight alert popup for quick user feedback.",
  },
  {
    slug: "redirectto",
    cliName: "redirectTo",
    file: "redirectTo.php",
    name: "redirectTo()",
    description: "Client-side redirect helper for dependency screens.",
  },
  {
    slug: "sharepage",
    cliName: "sharePage",
    file: "sharePage.php",
    name: "sharePage()",
    description: "Share the current page through the device share sheet where available.",
  },
  {
    slug: "sidebar",
    cliName: "sideBar",
    file: "sideBar.php",
    name: "sideBar()",
    description: "Responsive sidebar navigation widget.",
  },
];

const pluginFallback: FallbackEntry[] = [
  {
    slug: "carbon",
    cliName: "carbon",
    file: "index.php",
    name: "carbon()",
    description: "Carbon date helper exposed as a global oziScript function.",
  },
  {
    slug: "mail-agent",
    cliName: "mail_agent",
    file: "index.php",
    name: "mail_agent()",
    description: "PHPMailer-based email agent with a simple global function.",
  },
];

const fallbackActivity: DependencyCommit[] = [
  {
    sha: "6668d8b",
    url: `${REPO_URL}/commit/6668d8b`,
    message: "new update",
    date: "2025-12-29T20:22:03Z",
  },
  {
    sha: "449fb9f",
    url: `${REPO_URL}/commit/449fb9f`,
    message: "addedSidbar",
    date: "2025-10-15T23:52:35Z",
  },
  {
    sha: "1147b75",
    url: `${REPO_URL}/commit/1147b75`,
    message: "justAddedRedirectTo",
    date: "2025-10-14T00:59:30Z",
  },
];

function fallbackFor(kind: DependencyKind, slug: string): FallbackEntry | undefined {
  const list = kind === "widget" ? widgetFallback : pluginFallback;
  return list.find((item) => item.slug === slug);
}

function makeEntry(kind: DependencyKind, slug: string, discoveredFile: string): DependencyEntry {
  const known = fallbackFor(kind, slug);
  const file = known?.file ?? discoveredFile;
  const cliName =
    known?.cliName ??
    (kind === "widget" ? file.replace(/\.php$/i, "") : slug.replace(/-/g, "_"));
  const path =
    kind === "widget"
      ? `dependencies/widgets/${file}`
      : `dependencies/plugins/${cliName}/index.php`;

  return {
    slug,
    kind,
    name: known?.name ?? titleFromSlug(slug),
    file,
    path,
    sourcePath: path,
    sourceUrl: `${REPO_URL}/blob/${REPO.branch}/${path}`,
    rawUrl: `${RAW}/${path}`,
    installCommand: `php ozi ${kind} ${cliName} install`,
    cliName,
    description:
      known?.description ??
      (kind === "widget"
        ? "Installable oziDependency widget."
        : "Installable oziDependency plugin."),
    warning: known?.warning,
  };
}

function fallbackEntries(): DependencyEntry[] {
  return [
    ...widgetFallback.map((item) => makeEntry("widget", item.slug, item.file)),
    ...pluginFallback.map((item) => makeEntry("plugin", item.slug, item.file)),
  ];
}

function normalizeCommit(commit: ApiCommit): DependencyCommit {
  return {
    sha: commit.sha.slice(0, 7),
    url: commit.html_url,
    message: commit.commit.message.split("\n")[0] || "Dependency update",
    date: commit.commit.author.date,
  };
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "ozi-script-website",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function fetchText(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "ozi-script-website" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    return await response.text();
  } catch {
    return null;
  }
}

function entriesFromTree(tree: TreeItem[]): DependencyEntry[] {
  const widgetFiles = tree.filter(
    (item) => item.type === "blob" && /^dependencies\/widgets\/[^/]+\.php$/.test(item.path),
  );
  const pluginFiles = tree.filter(
    (item) => item.type === "blob" && /^dependencies\/plugins\/[^/]+\/index\.php$/.test(item.path),
  );

  return [
    ...widgetFiles.map((item) => {
      const file = item.path.split("/").pop() ?? "widget.php";
      return makeEntry("widget", slugify(file), file);
    }),
    ...pluginFiles.map((item) => {
      const slug = slugify(item.path.split("/")[2] ?? "plugin");
      return makeEntry("plugin", slug, "index.php");
    }),
  ];
}

async function fetchDependencyFiles(): Promise<{ entries: DependencyEntry[]; live: boolean }> {
  const tree = await fetchJson<{ tree: TreeItem[]; truncated: boolean }>(
    `${API}/git/trees/${REPO.branch}?recursive=1`,
  );

  if (!tree || tree.truncated) {
    return { entries: fallbackEntries(), live: false };
  }

  return { entries: entriesFromTree(tree.tree), live: true };
}

async function withLatestCommit(entry: DependencyEntry): Promise<DependencyEntry> {
  const commits = await fetchJson<ApiCommit[]>(
    `${API}/commits?path=${encodeURIComponent(entry.sourcePath)}&per_page=1`,
  );
  const latest = commits?.[0] ? normalizeCommit(commits[0]) : undefined;
  return { ...entry, updatedAt: latest?.date, latestCommit: latest };
}

export async function getDependencyIndex(): Promise<DependencyIndex> {
  const discovered = await fetchDependencyFiles();
  const entries = await Promise.all(discovered.entries.map(withLatestCommit));

  entries.sort((a, b) => {
    const byDate = (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
    return byDate !== 0 ? byDate : a.name.localeCompare(b.name);
  });

  return { entries, live: discovered.live };
}

export async function getDependencyEntry(slug: string): Promise<DependencyEntry | null> {
  const discovered = await fetchDependencyFiles();
  const found = discovered.entries.find((entry) => entry.slug === slug);
  if (!found) return null;
  return withLatestCommit(found);
}

export async function getDependencyActivity(): Promise<{
  items: DependencyCommit[];
  live: boolean;
}> {
  const commits = await fetchJson<ApiCommit[]>(`${API}/commits?per_page=12`);
  if (!commits || commits.length === 0) {
    return { items: fallbackActivity, live: false };
  }
  return { items: commits.slice(0, 6).map(normalizeCommit), live: true };
}

export function formatDependencyDate(iso?: string): string {
  if (!iso) return "Date unavailable";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function parseSource(entry: DependencyEntry, source: string | null) {
  if (!source) {
    return {
      guide: entry.description,
      functions: [] as Array<{ name: string; signature: string }>,
      usage: `<?php\n// Source unavailable; open the GitHub file for the full signature.\n// ${entry.sourceUrl}`,
    };
  }

  const docMatch = source.match(/\/\*\*([\s\S]*?)\*\//);
  const guide = docMatch
    ? docMatch[1]
        .split(/\r?\n/)
        .map((line) => line.replace(/^\s*\*\s?/, "").trim())
        .filter(Boolean)
        .join("\n")
    : entry.description;

  const functions = Array.from(
    source.matchAll(/function\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([\s\S]*?)\)\s*\{/g),
  ).map((match) => ({
    name: match[1],
    signature: `${match[1]}(${match[2].replace(/\s+/g, " ").trim()})`,
  }));

  const unique = functions.filter(
    (fn, index) => functions.findIndex((candidate) => candidate.name === fn.name) === index,
  );

  const calls = unique.length
    ? unique.map((fn) => `${fn.name}();`).join("\n")
    : `// No top-level function was detected in ${entry.file}.`;

  return {
    guide: guide || entry.description,
    functions: unique,
    usage: `<?php\n// components/index.php — after ${entry.installCommand}\n${calls}`,
  };
}

export async function getDependencyDoc(slug: string): Promise<DependencyDoc | null> {
  const entry = await getDependencyEntry(slug);
  if (!entry) return null;

  const source = await fetchText(entry.rawUrl);
  const parsed = parseSource(entry, source);

  return {
    entry,
    source,
    ...parsed,
    live: Boolean(source),
  };
}

export const staticDependencySlugs = [
  ...widgetFallback.map((item) => item.slug),
  ...pluginFallback.map((item) => item.slug),
];

export const dependencyRepositoryUrl = REPO_URL;
