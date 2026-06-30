"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Home, Newspaper, Building2, Phone, User } from "lucide-react";

const BOTTOM_NAV_LINKS = [
  { key: "home", href: "/dashboard", icon: Home },
  { key: "news", href: "/news", icon: Newspaper },
  { key: "properties", href: "/products", icon: Building2 }, // center, elevated
  { key: "about", href: "/about", icon: Phone },
  { key: "login", href: "/login", icon: User },
] as const;

export default function BottomNav() {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="relative mx-auto flex h-16 max-w-md items-stretch justify-between border-t border-slate-100 bg-white/95 px-1 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur">
        {BOTTOM_NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          const isCenter = link.key === "properties";
          const Icon = link.icon;

          if (isCenter) {
            return (
              <div
                key={link.href}
                className="relative flex flex-1 items-center justify-center"
              >
                <Link
                  href={link.href}
                  className="absolute -top-6 flex flex-col items-center gap-1"
                >
                  <span
                    className={clsx(
                      "flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-primary/30 ring-4 ring-white transition-all duration-300",
                      isActive
                        ? "bg-primary-dark"
                        : "bg-primary-foreground hover:bg-primary-dark",
                    )}
                  >
                    <Icon
                      className={clsx(
                        "size-7",
                        isActive ? "text-white" : "text-primary",
                      )}
                      strokeWidth={2.2}
                    />
                  </span>
                  <span
                    className={clsx(
                      "text-[10px] font-bold uppercase tracking-wide",
                      isActive ? "text-primary" : "text-slate-500",
                    )}
                  >
                    {t(link.key).toLocaleUpperCase(locale)}
                  </span>
                </Link>
              </div>
            );
          }

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-1 flex-col items-center justify-center gap-1"
            >
              <Icon
                className={clsx(
                  "size-5 transition-colors",
                  isActive ? "text-primary" : "text-slate-400",
                )}
                strokeWidth={isActive ? 2.4 : 2}
              />
              <span
                className={clsx(
                  "text-[10px] font-bold uppercase tracking-wide transition-colors",
                  isActive ? "text-primary" : "text-slate-500",
                )}
              >
                {t(link.key).toLocaleUpperCase(locale)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
