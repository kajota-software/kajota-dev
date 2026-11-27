import { footer, nav } from "@/content/landing";
import { SITE_NAME } from "@/lib/config";
import Logo from "./Logo";

type NavItem = { label: string; href: string };

const landingLinks: NavItem[] = [...nav, { label: "Partners", href: "/partners" }];

export default function Footer({ links = landingLinks }: { links?: NavItem[] } = {}) {
  return (
    <footer className="border-t border-line bg-white pb-28 md:pb-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 pt-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-2 leading-relaxed text-muted">{footer.tagline}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="-mx-2 flex flex-wrap">
            {links.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-11 items-center px-2 text-[15px] text-muted hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-8 flex w-full max-w-6xl flex-col gap-1 px-5 text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>© {SITE_NAME}</p>
        <p>{footer.madeIn}</p>
      </div>
    </footer>
  );
}
