export const siteConfig = {
  brand: "oziScript",
  title: "oziScript",
  tagline: "Learn once, build anywhere.",
  description: "Create web, PWA and native apps with PHP widgets and cores.",
  version: "1.0.0",
  repository: "https://github.com/datruth14/oziScript",
  dependencies: "https://github.com/datruth14/oziDependencies",
  ci: "https://github.com/datruth14/oziScript/actions/workflows/ci.yml",
  issues: "https://github.com/datruth14/oziScript/issues",
  releaseChecklist:
    "https://github.com/datruth14/oziScript/blob/master/docs/release-checklist.md",
  nativeValidation:
    "https://github.com/datruth14/oziScript/blob/master/docs/native-build-validation.md",
};

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  {
    label: "Docs",
    href: "/docs",
    children: [
      { label: "Guides", href: "/docs" },
      { label: "Components", href: "/components" },
      { label: "APIs", href: "/apis" },
      { label: "Architecture", href: "/architecture" },
    ],
  },
  {
    label: "Dependencies",
    href: "/dependencies",
    children: [
      { label: "Live catalog", href: "/dependencies" },
      { label: "Latest updates", href: "/dependencies#latest" },
      { label: "Install flow", href: "/dependencies#install" },
    ],
  },
  { label: "Releases", href: "/releases" },
  { label: "Contributing", href: "/contributing" },
  { label: "Community", href: "/community" },
  { label: "Showcase", href: "/showcase" },
  { label: "Blog", href: "/blog" },
];

export type DocLink = { label: string; href: string };
export type DocGroup = { title: string; items: DocLink[] };

const sharedGroups: DocGroup[] = [
  {
    title: "Start here",
    items: [
      { label: "Overview", href: "/docs" },
      { label: "Installation guide", href: "/docs#installation" },
      { label: "Quickstart", href: "/docs#quickstart" },
      { label: "Routing & screens", href: "/docs#routing" },
      { label: "Widgets", href: "/docs#widgets" },
    ],
  },
  {
    title: "Build",
    items: [
      { label: "Cores", href: "/architecture#cores" },
      { label: "Services & auth", href: "/architecture#services" },
      { label: "Database", href: "/architecture#database" },
      { label: "Security", href: "/apis#security" },
    ],
  },
];

export const docsGroups: Record<string, DocGroup[]> = {
  docs: [
    ...sharedGroups,
    {
      title: "Reference",
      items: [
        { label: "ozi CLI", href: "/docs#cli" },
        { label: "Configuration", href: "/docs#configuration" },
        { label: "Testing", href: "/docs#testing" },
      ],
    },
  ],
  components: [
    ...sharedGroups,
    {
      title: "oziDependencies",
      items: [
        { label: "Widget catalog", href: "/components#catalog" },
        { label: "Install a widget", href: "/components#install" },
        { label: "React ports", href: "/components#ports" },
      ],
    },
  ],
  dependencies: [
    ...sharedGroups,
    {
      title: "oziDependencies",
      items: [
        { label: "Live catalog", href: "/dependencies" },
        { label: "Latest updates", href: "/dependencies#latest" },
        { label: "Widgets", href: "/dependencies#widgets" },
        { label: "Plugins", href: "/dependencies#plugins" },
        { label: "Install flow", href: "/dependencies#install" },
      ],
    },
  ],
  apis: [
    ...sharedGroups,
    {
      title: "Endpoints",
      items: [
        { label: "Backend calls", href: "/apis#backend" },
        { label: "JSON APIs", href: "/apis#json" },
        { label: "Device bridge", href: "/apis#device" },
        { label: "Errors", href: "/apis#errors" },
      ],
    },
  ],
  architecture: [
    ...sharedGroups,
    {
      title: "Internals",
      items: [
        { label: "Request lifecycle", href: "/architecture#lifecycle" },
        { label: "PSR-4 autoloading", href: "/architecture#autoloading" },
        { label: "Migrations", href: "/architecture#migrations" },
        { label: "Native builds", href: "/architecture#native" },
      ],
    },
  ],
  releases: [
    ...sharedGroups,
    {
      title: "Release notes",
      items: [
        { label: "Current build", href: "/releases#current" },
        { label: "Verification", href: "/releases#verification" },
        { label: "Human gates", href: "/releases#gates" },
      ],
    },
  ],
  updates: [
    ...sharedGroups,
    {
      title: "Changelog",
      items: [
        { label: "Latest update", href: "/updates#updates" },
        { label: "Full changelog", href: "/updates#changelog" },
      ],
    },
  ],
  showcase: sharedGroups,
  blog: sharedGroups,
  community: sharedGroups,
  contributing: [
    ...sharedGroups,
    {
      title: "Contribute",
      items: [
        { label: "Workflow", href: "/contributing#workflow" },
        { label: "Checks", href: "/contributing#checks" },
        { label: "Docs", href: "/contributing#docs" },
      ],
    },
  ],
  dashboard: sharedGroups,
  widget: [
    ...sharedGroups,
    { title: "Widgets", items: [{ label: "Install", href: "/widget#install" }] },
  ],
};

export type SearchEntry = {
  title: string;
  href: string;
  description: string;
  section: string;
};

export const searchEntries: SearchEntry[] = [
  {
    title: "Quickstart",
    href: "/docs#quickstart",
    description: "Create a screen, wire a view, and print your first widget.",
    section: "Docs",
  },
  {
    title: "Routing & screens",
    href: "/docs#routing",
    description: "Pretty URLs, screen files and view functions.",
    section: "Docs",
  },
  {
    title: "ozi CLI",
    href: "/docs#cli",
    description: "Scaffold screens, widgets, builds and audits from the terminal.",
    section: "Docs",
  },
  {
    title: "Widget catalog",
    href: "/components#catalog",
    description: "heroSection49, navBar2, cardItem and fab from oziDependencies.",
    section: "Components",
  },
  {
    title: "Install a widget",
    href: "/components#install",
    description: "Add a dependency widget and register it in system_config.php.",
    section: "Components",
  },
  {
    title: "Live dependency catalog",
    href: "/dependencies",
    description: "Every widget and plugin currently published in oziDependencies.",
    section: "Dependencies",
  },
  {
    title: "Latest dependency updates",
    href: "/dependencies#latest",
    description: "Recent commits and newly published widget/plugin files.",
    section: "Dependencies",
  },
  {
    title: "Install a dependency",
    href: "/dependencies#install",
    description: "Use php ozi widget or php ozi plugin, then audit the app.",
    section: "Dependencies",
  },
  {
    title: "fab() docs",
    href: "/dependencies/fab",
    description: "Install and call the floating action button widget.",
    section: "Dependencies",
  },
  {
    title: "modal() docs",
    href: "/dependencies/modal",
    description: "Install and call the modal dialog widget.",
    section: "Dependencies",
  },
  {
    title: "Backend calls",
    href: "/apis#backend",
    description: "call_bk_request() and the /bk/* endpoint convention.",
    section: "APIs",
  },
  {
    title: "JSON APIs",
    href: "/apis#json",
    description: "Ship /api/* endpoints straight from cores/api.",
    section: "APIs",
  },
  {
    title: "Device bridge",
    href: "/apis#device",
    description: "One OziDevice API for web, PWA, Electron, Capacitor and native.",
    section: "APIs",
  },
  {
    title: "Security helpers",
    href: "/apis#security",
    description: "Auth, roles, CSRF and rate limiting for backend and API routes.",
    section: "APIs",
  },
  {
    title: "Architecture overview",
    href: "/architecture",
    description: "Cores, services, autoloading and the request lifecycle.",
    section: "Architecture",
  },
  {
    title: "Database",
    href: "/architecture#database",
    description: "One database.sql, transactions and reversible migrations.",
    section: "Architecture",
  },
  {
    title: "Native build validation",
    href: "/architecture#native",
    description: "Run php ozi build check before a production release.",
    section: "Architecture",
  },
  {
    title: "Latest release",
    href: "/releases#current",
    description: "Commit 1b3ab36, green CI and 91.06% coverage.",
    section: "Releases",
  },
  {
    title: "Release checklist",
    href: "/releases#gates",
    description: "The human sign-off required before tagging a release.",
    section: "Releases",
  },
  {
    title: "Contributing",
    href: "/contributing#workflow",
    description: "Fork, test, lint and open a pull request.",
    section: "Contributing",
  },
  {
    title: "Community",
    href: "/community",
    description: "Repository, issues, CI and the dependency project.",
    section: "Community",
  },
  {
    title: "Showcase",
    href: "/showcase",
    description: "What teams are building with oziScript.",
    section: "Showcase",
  },
  {
    title: "Updates",
    href: "/updates",
    description: "Full changelog for the current framework build.",
    section: "Releases",
  },
];

export type WidgetEntry = {
  name: string;
  file: string;
  signature: string;
  description: string;
  port: string;
};

export const widgetCatalog: WidgetEntry[] = [
  {
    name: "heroSection49()",
    file: "hero_section.php",
    signature: "heroSection49($title, $subTitle, $primaryBtnText, $secondaryBtnText, $illustration, $bg)",
    description: "Gradient hero with headline, two CTAs and a floating illustration.",
    port: "OziHero49",
  },
  {
    name: "navBarStyle2() + navBar2()",
    file: "navbar.php",
    signature: "navBarStyle2($bgColor, $textColor, $sideBarBg); navBar2($logo, $navContents)",
    description: "Sticky top navigation with brand, links and a mobile sidebar trigger.",
    port: "OziNavbar",
  },
  {
    name: "cardItemStyle() + cardItem()",
    file: "cardItems.php",
    signature: "cardItemStyle($bgcolor, $color); cardItem($imgUrl, $title, $des, $spaceBetween)",
    description: "Bootstrap-style image card used for features and catalog entries.",
    port: "OziCardItem",
  },
  {
    name: "fab()",
    file: "fab.php",
    signature: "fab($direction, $bgColor, $color, $icon, $href, $onClick)",
    description: "Fixed circular action button for a primary destination.",
    port: "OziFloatingAction",
  },
];

export const cliSteps = [
  {
    command: "php ozi screen about create",
    label: "Create a screen",
    detail: "Registers the route, view function and component file for you.",
  },
  {
    command: "php ozi widget fab install",
    label: "Install a widget",
    detail: "Copies an oziDependencies widget into system_files/widgets/.",
  },
  {
    command: "php ozi audit",
    label: "Audit the app",
    detail: "Checks routes, widgets, config and the single-database rule.",
  },
  {
    command: "php ozi build check android DEVICE_ID",
    label: "Pre-flight a native build",
    detail: "Validates SDK/config before the physical device release gate.",
  },
];
