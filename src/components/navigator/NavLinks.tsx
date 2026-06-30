"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  Building2,
  Home,
  Newspaper,
  Phone,
  Settings,
  SquareChartGantt,
  Store,
} from "lucide-react";

export const NAV_LINKS = [
  { key: "home", href: "/dashboard", icon: Home },
  { key: "properties", href: "/products", icon: Building2 },
  { key: "services", href: "/services", icon: Settings },
  { key: "documents", href: "/documents", icon: SquareChartGantt },
  { key: "market", href: "/market", icon: Store },
  { key: "news", href: "/news", icon: Newspaper },
  { key: "about", href: "/about", icon: Phone },
] as const;

type NavLinksProps = {
  mobile?: boolean;
  onClick?: () => void;
};

export function NavLinks({ mobile = false, onClick }: NavLinksProps) {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const pathname = usePathname();
  console.log("mobile", mobile);
  return (
    <div
      className={clsx(
        mobile
          ? "flex flex-col gap-2"
          : "flex items-center gap-1 rounded-2xl border border-slate-100/50 bg-slate-50/80 p-1.5",
      )}
    >
      {NAV_LINKS.map((link) => {
        const isActive = pathname === link.href;
        const Icon = link.icon;

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClick}
            className={clsx(
              mobile
                ? "flex gap-4 rounded-lg mx-4 px-4 py-3 text-sm font-semibold transition"
                : "rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-all duration-300",
              isActive
                ? mobile
                  ? "bg-white text-primary"
                  : "bg-white text-primary shadow-sm ring-1 ring-slate-100"
                : mobile
                  ? "hover:bg-muted"
                  : "text-slate-500 hover:bg-white hover:text-primary",
            )}
          >
            {mobile ? (
              <Icon
                className={clsx(
                  "size-4 transition-colors",
                  isActive ? "text-primary" : "text-slate-400",
                )}
                strokeWidth={isActive ? 2.4 : 2}
              />
            ) : (
              ""
            )}
            {mobile ? t(link.key) : t(link.key).toLocaleUpperCase(locale)}
          </Link>
        );
      })}
    </div>
  );
}
