"use client";

import { useLanguage } from "@/src/components/language-provider";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-ink px-5 pb-10 text-xs text-white/50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
        <span>© 2026 {t.footer}</span>
        <a href="/privacy" className="transition-colors hover:text-white">
          {t.contact.privacy}
        </a>
      </div>
    </footer>
  );
};
