"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaInfoCircle } from "react-icons/fa";

const navItems = [
  { href: "/", label: "Home", Icon: FaHome },
  { href: "/about", label: "About", Icon: FaInfoCircle },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-gray-900 hover:bg-gray-100"
          aria-label="Go to home"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-500 text-white">
            HL
          </span>
          <span className="hidden sm:block">High Level</span>
        </Link>

        <nav aria-label="Primary">
          <ul className="flex items-center gap-1">
            {navItems.map(({ href, label, Icon }) => {
              const active = isActivePath(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={
                      "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition " +
                      (active
                        ? "bg-red-50 text-red-700 ring-1 ring-red-100"
                        : "text-gray-700 hover:bg-gray-100")
                    }
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:block">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
