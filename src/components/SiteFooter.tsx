import Link from "next/link";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-amber-100/40 bg-slate-950 text-slate-200">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-lg font-semibold">Zuheir Realty</p>
          <p className="text-sm text-slate-400">
            Independent development advisory for residential, mixed-use, and repositioning work.
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400">Chicago | Austin | Tacoma</p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Explore</p>
          <div className="flex flex-col gap-2">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-slate-300 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Get in touch</p>
          <p>hello@zuheir.com</p>
          <p>+1 (312) 555-0194</p>
        </div>
      </div>
      <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        Copyright {new Date().getFullYear()} Zuheir Realty. All rights reserved.
      </div>
    </footer>
  );
}
