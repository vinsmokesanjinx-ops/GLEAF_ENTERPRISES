import { useState } from 'react';
import { ASSETS, FOOTER_INFO_ITEMS, FooterInfoItem, scrollToSection } from '../data/siteData';
import type { ElectronicsTab } from './Navbar';

interface FooterProps {
  onSelectElectronicsTab: (tab: ElectronicsTab) => void;
  onOpenInfo: (item: FooterInfoItem) => void;
}

export function Footer({ onSelectElectronicsTab, onOpenInfo }: FooterProps) {
  const [emblemFailed, setEmblemFailed] = useState(false);
  const [wordmarkFailed, setWordmarkFailed] = useState(false);

  const goElectronics = (tab: ElectronicsTab) => {
    onSelectElectronicsTab(tab);
    scrollToSection('electronics');
  };

  return (
    <footer className="border-t border-[#F3F0E8]/12 bg-[#101010] text-[#F3F0E8]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:col-span-6">
            {!emblemFailed && (
              <img
                src={ASSETS.logoEmblem}
                alt="Gleaf Enterprises emblem"
                referrerPolicy="no-referrer"
                onError={() => setEmblemFailed(true)}
                className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
              />
            )}
            {!wordmarkFailed ? (
              <img
                src={ASSETS.wordmarkIvory}
                alt="Gleaf Enterprises — Innovate, Invest, Drive"
                referrerPolicy="no-referrer"
                onError={() => setWordmarkFailed(true)}
                className="h-20 w-auto object-contain sm:h-24"
              />
            ) : (
              <span className="font-display text-2xl font-bold tracking-tight text-[#F3F0E8]">
                GLEAF ENTERPRISES
              </span>
            )}
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4 lg:col-span-6"
          >
            <button
              type="button"
              onClick={() => goElectronics('franchisee')}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              Franchisee
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fintech')}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              Fintech
            </button>
            <button
              type="button"
              onClick={() => goElectronics('products')}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo(FOOTER_INFO_ITEMS.news)}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              News
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo(FOOTER_INFO_ITEMS.partners)}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              Partners
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo(FOOTER_INFO_ITEMS.support)}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              Support
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo(FOOTER_INFO_ITEMS.privacy)}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo(FOOTER_INFO_ITEMS.terms)}
              className="editorial-link w-fit py-1 text-left text-sm text-[#F3F0E8]/80 transition-colors hover:text-[#D5FF3F]"
            >
              Terms of Service
            </button>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F3F0E8]/12 pt-8 text-xs text-[#F3F0E8]/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">© 2026 Gleaf Enterprises.</p>
          <p>Investments are subject to market risks. Returns are not guaranteed.</p>
        </div>
      </div>
    </footer>
  );
}
