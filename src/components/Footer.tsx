"use client";

import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="bg-emerald-deep text-ivory border-t border-champagne/20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-ivory/12">
          {/* Brand */}
          <div className="lg:col-span-5 flex flex-col gap-4 max-w-sm">
            <Logo dark />
            <p className="text-sm text-cream/80 leading-relaxed">{t.footer.tagline}</p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/20 rounded-[2px] text-ivory hover:border-champagne hover:text-champagne transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/20 rounded-[2px] text-ivory hover:border-champagne hover:text-champagne transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/20 rounded-[2px] text-ivory hover:border-champagne hover:text-champagne transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {locale === "es" ? "Explorar" : "Explore"}
            </p>
            <nav className="flex flex-col gap-2.5 text-sm text-cream/80" aria-label="Footer explore">
              <Link href="/proyectos" className="hover:text-ivory transition-colors w-fit">
                {t.nav.proyectos}
              </Link>
              <Link href="/propiedades" className="hover:text-ivory transition-colors w-fit">
                {t.nav.propiedades}
              </Link>
              <Link href="/interiores" className="hover:text-ivory transition-colors w-fit">
                {t.nav.interiores}
              </Link>
              <Link href="/blog" className="hover:text-ivory transition-colors w-fit">
                {t.nav.blog}
              </Link>
            </nav>
          </div>

          {/* Studio */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {locale === "es" ? "Firma" : "Firm"}
            </p>
            <nav className="flex flex-col gap-2.5 text-sm text-cream/80" aria-label="Footer firm">
              <Link href="/sobre-mi" className="hover:text-ivory transition-colors w-fit">
                {t.nav.sobreMi}
              </Link>
              <Link href="/vende-o-alquila" className="hover:text-ivory transition-colors w-fit">
                {t.nav.vende}
              </Link>
              <Link href="/login" className="hover:text-ivory transition-colors w-fit">
                {locale === "es" ? "Ingresar" : "Sign in"}
              </Link>
            </nav>
          </div>

          {/* Direct contact */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {locale === "es" ? "Atención directa" : "Direct advisory"}
            </p>
            <p className="text-sm text-cream/80 leading-relaxed">
              {locale === "es"
                ? "Ciudad de Panamá · Asesoría confidencial para compra, venta, alquiler e interiorismo."
                : "Panama City · Confidential advisory for buying, selling, renting, and interiors."}
            </p>
            <a
              href="https://wa.me/50760000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-champagne hover:bg-ivory text-emerald-deep text-sm font-semibold px-5 py-3 rounded-[2px] transition-colors self-start"
            >
              {t.footer.whatsapp}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-cream/65">
          <p>{t.footer.rights}</p>
          <p>{locale === "es" ? "Panamá · Bienes Raíces & Diseño" : "Panama · Real Estate & Design"}</p>
        </div>
      </div>
    </footer>
  );
}
