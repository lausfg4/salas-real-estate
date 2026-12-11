"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, User as UserIcon } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const { user } = useStore();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.inicio },
    { href: "/proyectos", label: t.nav.proyectos },
    { href: "/propiedades", label: t.nav.propiedades },
    { href: "/interiores", label: t.nav.interiores },
    { href: "/vende-o-alquila", label: t.nav.vende },
    { href: "/blog", label: t.nav.blog },
    { href: "/sobre-mi", label: t.nav.sobreMi },
  ];

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-sm border-b border-warm-border">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 h-20 flex items-center justify-between gap-4">
        <Logo compact={false} />

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Navegación principal">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm transition-colors ${
                  active
                    ? "font-semibold text-emerald-deep"
                    : "font-normal text-stone-muted hover:text-emerald-deep"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-6 h-[1.5px] bg-champagne" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden xl:flex items-center gap-3.5">
          <div
            className="inline-flex items-center gap-2 px-2.5 py-1.5 border border-warm-border rounded-[2px] text-xs"
            role="group"
            aria-label="Idioma"
          >
            <button
              type="button"
              onClick={() => setLocale("es")}
              className={`cursor-pointer transition-colors ${
                locale === "es"
                  ? "font-semibold text-emerald-deep"
                  : "text-stone-muted hover:text-emerald-deep"
              }`}
            >
              ES
            </button>
            <span className="w-[1px] h-3 bg-warm-border" />
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`cursor-pointer transition-colors ${
                locale === "en"
                  ? "font-semibold text-emerald-deep"
                  : "text-stone-muted hover:text-emerald-deep"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href={user ? (user.role === "admin" ? "/admin" : "/perfil") : "/login"}
            className="inline-flex items-center gap-1.5 border border-warm-border hover:border-emerald-brand text-emerald-deep text-xs font-semibold px-3 py-2 rounded-[2px] transition-colors"
          >
            <UserIcon className="w-3.5 h-3.5" />
            {user ? (user.role === "admin" ? "Admin" : user.name.split(" ")[0]) : locale === "es" ? "Ingresar" : "Sign in"}
          </Link>

          <Link
            href="/vende-o-alquila"
            className="bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-5 py-2.5 rounded-[2px] transition-colors"
          >
            {t.nav.agendar}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            className="px-2.5 py-1.5 border border-warm-border rounded-[2px] text-xs font-semibold text-emerald-deep"
          >
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Abrir menú"
            className="p-2 text-emerald-deep"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="xl:hidden bg-ivory border-b border-warm-border px-5 py-6 flex flex-col gap-4">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`text-base py-1 ${
                  active ? "font-semibold text-emerald-deep" : "text-stone-muted"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/vende-o-alquila"
            onClick={() => setOpen(false)}
            className="mt-2 bg-emerald-brand text-white text-center text-sm font-semibold px-5 py-3 rounded-[2px]"
          >
            {t.nav.agendar}
          </Link>
        </div>
      )}
    </header>
  );
}
