"use client";

import { useLanguage } from "@/src/components/language-provider";

// Fixed bottom button on phones, so the brief form is one tap away while scrolling.
export const MobileCta = () => {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 p-3 backdrop-blur md:hidden">
      <a
        href="#contact"
        className="block rounded-full w-full bg-accent px-6 py-3 text-center text-sm font-medium text-white shadow-lg shadow-accent/25"
      >
        {t.hero.primary}
      </a>
    </div>
  );
};
