import Link from "next/link";

export default function OziFooter({
  copyright = "oziScript Framework",
}: {
  copyright?: string;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p className="text-sm text-slate-500">
          &copy; {year} {copyright}
        </p>

        <Link href="/" title="Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon-32x32.png" alt="logo" className="h-8 w-8" />
        </Link>

        <ul className="flex items-center gap-5 text-sm text-slate-500">
          <li>
            <a href="#" className="transition hover:text-slate-900">
              Privacy
            </a>
          </li>
          <li>
            <a href="#" className="transition hover:text-slate-900">
              Terms
            </a>
          </li>
          <li>
            <a href="#" className="transition hover:text-slate-900">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
