import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ASSETS, scrollToSection } from '../data/siteData';

export type ElectronicsTab = 'franchisee' | 'products';

interface NavbarProps {
  onSelectElectronicsTab: (tab: ElectronicsTab) => void;
}

export function Navbar({ onSelectElectronicsTab }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileElectronicsOpen, setMobileElectronicsOpen] = useState(true);
  const [emblemFailed, setEmblemFailed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navigate = (sectionId: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    scrollToSection(sectionId);
  };

  const navigateElectronics = (tab: ElectronicsTab) => {
    onSelectElectronicsTab(tab);
    setDropdownOpen(false);
    setMobileOpen(false);
    scrollToSection('electronics');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#F3F0E8]/12 bg-[#101010]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#101010]/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px] lg:px-12">
        {/* Zone 1: Brand mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigate('home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          aria-label="Gleaf Enterprises Home"
        >
          {!emblemFailed && (
            <img
              src={ASSETS.logoEmblem}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setEmblemFailed(true)}
              className="h-8 w-8 shrink-0 object-contain"
            />
          )}
          <span className="font-display text-lg font-bold tracking-tight text-[#F3F0E8]">
            GLEAF
          </span>
        </a>

        {/* Zone 2: Desktop navigation */}
        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-8"
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
            className="editorial-link shrink-0 whitespace-nowrap text-sm font-medium text-[#F3F0E8]/85 transition-colors hover:text-[#D5FF3F]"
          >
            Home
          </a>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="editorial-link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-[#F3F0E8]/85 transition-colors hover:text-[#D5FF3F]"
            >
              Electronics
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-[#D5FF3F]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Electronics submenu"
                className="absolute left-0 top-full w-48 pt-3"
              >
                <div className="border border-[#F3F0E8]/15 bg-[#101010] py-1.5 shadow-2xl">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateElectronics('franchisee')}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-[#F3F0E8]/90 transition-colors hover:bg-[#D5FF3F] hover:text-[#101010]"
                  >
                    Franchisee
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateElectronics('products')}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-[#F3F0E8]/90 transition-colors hover:bg-[#D5FF3F] hover:text-[#101010]"
                  >
                    Products
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href="#fintech"
            onClick={(e) => {
              e.preventDefault();
              navigate('fintech');
            }}
            className="editorial-link shrink-0 whitespace-nowrap text-sm font-medium text-[#F3F0E8]/85 transition-colors hover:text-[#D5FF3F]"
          >
            Fintech
          </a>

          <a
            href="#pms"
            onClick={(e) => {
              e.preventDefault();
              navigate('pms');
            }}
            className="editorial-link shrink-0 whitespace-nowrap text-sm font-medium text-[#F3F0E8]/85 transition-colors hover:text-[#D5FF3F]"
          >
            PMS
          </a>

          <a
            href="#ev"
            onClick={(e) => {
              e.preventDefault();
              navigate('ev');
            }}
            className="editorial-link shrink-0 whitespace-nowrap text-sm font-medium text-[#F3F0E8]/85 transition-colors hover:text-[#D5FF3F]"
          >
            EV
          </a>

          <a
            href="#corporate-it"
            onClick={(e) => {
              e.preventDefault();
              navigate('corporate-it');
            }}
            className="editorial-link shrink-0 whitespace-nowrap text-sm font-medium text-[#F3F0E8]/85 transition-colors hover:text-[#D5FF3F]"
          >
            Corporate IT
          </a>
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('contact');
            }}
            data-cursor="magnetic"
            className="hidden shrink-0 whitespace-nowrap border border-[#D5FF3F] bg-[#D5FF3F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#101010] transition-colors hover:bg-transparent hover:text-[#D5FF3F] lg:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#F3F0E8]/20 text-[#F3F0E8] transition-colors hover:border-[#D5FF3F] hover:text-[#D5FF3F] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile full-screen navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-[#F3F0E8]/12 bg-[#101010] px-5 py-6 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#F3F0E8]/10">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className="py-4 font-display text-2xl font-bold text-[#F3F0E8] hover:text-[#D5FF3F]"
            >
              Home
            </a>

            <div className="py-3">
              <button
                type="button"
                onClick={() => setMobileElectronicsOpen((p) => !p)}
                aria-expanded={mobileElectronicsOpen}
                className="flex w-full items-center justify-between py-1 font-display text-2xl font-bold text-[#F3F0E8] hover:text-[#D5FF3F]"
              >
                Electronics
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    mobileElectronicsOpen ? 'rotate-180 text-[#D5FF3F]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileElectronicsOpen && (
                <div className="mt-2 flex flex-col gap-1 pl-4">
                  <button
                    type="button"
                    onClick={() => navigateElectronics('franchisee')}
                    className="min-h-[44px] py-2 text-left text-base text-[#F3F0E8]/80 hover:text-[#D5FF3F]"
                  >
                    Franchisee
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateElectronics('products')}
                    className="min-h-[44px] py-2 text-left text-base text-[#F3F0E8]/80 hover:text-[#D5FF3F]"
                  >
                    Products
                  </button>
                </div>
              )}
            </div>

            <a
              href="#fintech"
              onClick={(e) => {
                e.preventDefault();
                navigate('fintech');
              }}
              className="py-4 font-display text-2xl font-bold text-[#F3F0E8] hover:text-[#D5FF3F]"
            >
              Fintech
            </a>

            <a
              href="#pms"
              onClick={(e) => {
                e.preventDefault();
                navigate('pms');
              }}
              className="py-4 font-display text-2xl font-bold text-[#F3F0E8] hover:text-[#D5FF3F]"
            >
              PMS
            </a>

            <a
              href="#ev"
              onClick={(e) => {
                e.preventDefault();
                navigate('ev');
              }}
              className="py-4 font-display text-2xl font-bold text-[#F3F0E8] hover:text-[#D5FF3F]"
            >
              EV
            </a>

            <a
              href="#corporate-it"
              onClick={(e) => {
                e.preventDefault();
                navigate('corporate-it');
              }}
              className="py-4 font-display text-2xl font-bold text-[#F3F0E8] hover:text-[#D5FF3F]"
            >
              Corporate IT
            </a>

            <div className="pt-6">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('contact');
                }}
                className="flex min-h-[48px] w-full items-center justify-center bg-[#D5FF3F] px-6 py-3 font-mono text-xs font-medium uppercase tracking-widest text-[#101010]"
              >
                Contact
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
