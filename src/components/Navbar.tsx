"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const NAVBAR_HEIGHT_CLASS = "h-[72px]";

const NAV_LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/agent", label: "Agent" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
  { href: "/company", label: "Company" },
] as const;

const navLinkClass = {
  desktop:
    "text-xs font-normal text-ink no-underline py-2 px-4 rounded-sm transition-colors hover:bg-black/5",
  mobile:
    "text-[15px] font-medium text-ink no-underline py-3 px-4 rounded-lg transition-colors hover:bg-black/5",
};

const signInClass = {
  desktop:
    "hidden sm:inline-flex text-xs font-medium text-ink no-underline py-[10px] px-4 border border-text-secondary rounded-lg transition-colors hover:bg-black/5",
  mobile:
    "text-[15px] font-medium text-ink text-center no-underline py-[12px] px-4 border border-text-secondary rounded-lg transition-colors hover:bg-black/5",
};

const startFreeClass = {
  desktop:
    "text-xs font-medium text-white bg-ink no-underline py-[11px] px-4 rounded-lg flex items-center gap-2 transition-transform hover:scale-105",
  mobile:
    "text-[15px] font-medium text-white text-center bg-ink no-underline py-[12px] px-4 rounded-lg flex items-center justify-center gap-2 transition-transform active:scale-95",
};

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    );
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();

  const closeMenu = () => setIsMenuOpen(false);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: false });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavLinkClick =
    (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      closeMenu();

      if (pathname === href) {
        event.preventDefault();
        scrollToTop();
      }
    };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    closeMenu();

    void (async () => {
      if (pathname !== "/") {
        await router.push("/");
      }
      scrollToTop();
    })();
  };

  return (
    <>
      <header className="site-navbar fixed inset-x-0 top-0 z-50 flex w-full flex-col border-b border-border bg-white/[0.88] backdrop-blur-[12px]">
        <div
          className={cn(
            NAVBAR_HEIGHT_CLASS,
            "mx-auto flex w-full max-w-[1400px] items-center justify-between px-4 md:px-12",
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-[10px]"
            onClick={handleLogoClick}
          >
            <div className="flex h-[30px] w-[30px] items-center justify-center rounded-md bg-ink text-[17px] font-extrabold leading-none text-warning">
              K
            </div>
            <span className="text-lg font-bold tracking-[-0.3px]">kribana</span>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={navLinkClass.desktop}
                onClick={handleNavLinkClick(href)}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href={routes.signIn} className={signInClass.desktop}>
              Sign in
            </Link>
            <Link href={routes.demo} className={startFreeClass.desktop}>
              Book a demo <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              className="flex items-center justify-center rounded-md p-2.5 text-ink hover:bg-black/5 lg:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
            >
              <MenuIcon open={isMenuOpen} />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            className={cn(
              "absolute inset-x-0 top-[72px] flex w-full flex-col gap-4 border-t border-border bg-white px-4 pb-6 shadow-lg lg:hidden",
            )}
          >
            <nav className="mt-4 flex flex-col gap-2">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={handleNavLinkClick(href)}
                  className={navLinkClass.mobile}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="mt-2 flex flex-col gap-3">
              <Link
                href={routes.signIn}
                onClick={closeMenu}
                className={signInClass.mobile}
              >
                Sign in
              </Link>
              <Link href={routes.demo} onClick={closeMenu} className={startFreeClass.mobile}>
                Book a demo <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <div className={cn(NAVBAR_HEIGHT_CLASS, "shrink-0")} aria-hidden="true" />
    </>
  );
}
