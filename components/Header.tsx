import { nav } from "@/content/landing";
import CtaButton from "./CtaButton";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/5 bg-white/60 shadow-[0_1px_8px_rgb(0_0_0/0.04)] backdrop-blur-md backdrop-saturate-150">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium text-muted transition-colors hover:bg-alt hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <CtaButton plain />
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
