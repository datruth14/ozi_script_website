import Link from "next/link";

export default function OziCardItem({
  icon,
  title,
  description,
  href,
  external = false,
  eyebrow,
}: {
  icon: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
  eyebrow?: string;
}) {
  const content = (
    <>
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm">
          <i className={icon} aria-hidden="true"></i>
        </span>
        {eyebrow && (
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">
            {eyebrow}
          </span>
        )}
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
        {external ? "Open resource" : "Learn more"}
        <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
      </span>
    </>
  );

  const classes =
    "ozi-card-item block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-900/5";

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
