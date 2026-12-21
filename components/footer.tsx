"use client";

import { useLanguage } from "@/components/language-provider";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-ink px-5 pb-10 text-xs text-white/50">
      <div className="mx-auto max-w-6xl border-t border-white/15 pt-6">
        © 2026 {t.footer}
      </div>
    </footer>
  );
};
