"use client";

import Link from "next/link";
import { Menu, Bell } from "lucide-react";

import { NavLinks } from "./NavLinks";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const t = useTranslations("navbar");
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="w-72 py-4 pb-16"
              showCloseButton={false}
            >
              <SheetHeader>
                <SheetTitle>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 text-lg font-bold"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                      L
                    </span>
                    Logo
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-8">
                <NavLinks mobile />
              </div>
              <div className="flex-1" />
              <div className="mt-8 mx-4 flex flex-col gap-3">
                <Button className="h-11" variant="outline" asChild>
                  <Link href="/login">Đăng nhập</Link>
                </Button>

                <Button className="h-11" asChild>
                  <Link href="/register">Đăng ký</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          {/* Logo */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-lg font-bold"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              L
            </span>
            Logo
          </Link>
        </div>

        {/* Desktop */}
        <nav className="hidden lg:block">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-2">
            <Button
              className="h-11 px-6 flex items-center justify-center rounded-xl bg-white text-primary text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark hover:shadow-xl transition-all hover:-translate-y-0.5"
              size="lg"
              variant="ghost"
              asChild
            >
              <Link href="/login">{t("login")}</Link>
            </Button>

            <Button
              className="h-11 px-6 flex items-center justify-center rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark hover:shadow-xl transition-all hover:-translate-y-0.5"
              size="lg"
              asChild
            >
              <Link href="/register">{t("register")}</Link>
            </Button>
          </div>
        </div>

        {/* Mobile */}
        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Bell className="size-4" />
            </Button>
          </SheetTrigger>
        </Sheet>
      </div>
    </header>
  );
}
