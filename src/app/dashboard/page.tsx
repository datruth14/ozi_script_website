import { oziConfig } from "@/lib/ozi";
import { DashboardPlatform } from "@/components/HomeDemos";

export default function Dashboard() {
  return (
    <div className="ozi-fade-up">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
        <i className="fas fa-gauge-high text-indigo-600 mr-2"></i>Dashboard
      </h1>
      <p className="mt-2 text-slate-500">
        The app-wide shell: a dark sidebar on the left, your content here. My own nav comes from{" "}
        <code>system_files/config/app.php</code> - and so does the sidebar on every other screen.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <i className="fas fa-bolt"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500">Screens</p>
              <p className="text-2xl font-extrabold text-slate-900">4</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <i className="fas fa-cubes"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500">Widgets</p>
              <p className="text-2xl font-extrabold text-slate-900">3</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <i className="fas fa-mobile-alt"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500">Platform</p>
              <p className="text-2xl font-extrabold text-slate-900">
                <DashboardPlatform />
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <i className="fas fa-layer-group"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500">Version</p>
              <p className="text-2xl font-extrabold text-slate-900">{oziConfig.version}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">
          <i className="fas fa-code text-indigo-600 mr-2"></i>Where the shell is configured
        </h2>
        <pre className="mt-4 rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100 overflow-x-auto">
          <code>
            {"// system_files/config/app.php  ->  a single source of navigation"}
            <br />
            {`'sidebar' => [`}
            <br />
            {`    'enabled' => true,`}
            <br />
            {`    'brand'   => 'My App',`}
            <br />
            {`    'links'   => [`}
            <br />
            {`        "Dashboard" => linkTo("dashboard"),`}
            <br />
            {`        "Home"      => linkTo("homepage"),`}
            <br />
            {`    ],`}
            <br />
            {`],`}
          </code>
        </pre>
        <p className="mt-4 text-sm text-slate-500">
          Set <code>enabled</code> to <code>false</code> and screens render bare again. Screen files
          (<code>screens/dashboard</code>) never deal with the shell - they just load a view
          function, which loads a component like this one.
        </p>
      </div>
    </div>
  );
}
