"use client";

import { Instagram, Facebook, Linkedin } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-emerald-deep text-ivory border-t border-emerald-brand/40">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-3">
          <Logo dark />
          <p className="text-sm text-cream/80">{t.footer.tagline}</p>
        </div>

        <p className="text-xs text-cream/70">{t.footer.rights}</p>

        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2.5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2.5 border border-champagne/70 rounded-[2px] text-ivory hover:bg-champagne hover:text-emerald-deep transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="p-2.5 border border-champagne/70 rounded-[2px] text-ivory hover:bg-champagne hover:text-emerald-deep transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 border border-champagne/70 rounded-[2px] text-ivory hover:bg-champagne hover:text-emerald-deep transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <a
            href="https://wa.me/50760000000"
            target="_blank"
            rel="noreferrer"
            className="bg-champagne hover:bg-ivory text-emerald-deep text-sm font-semibold px-5 py-2.5 rounded-[2px] transition-colors"
          >
            {t.footer.whatsapp}
          </a>
        </div>
      </div>
    </footer>
  );
}
