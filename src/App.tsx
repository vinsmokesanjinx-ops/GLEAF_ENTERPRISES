import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ASSETS, FooterInfoItem, scrollToSection } from './data/siteData';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, type ElectronicsTab } from './components/Navbar';
import { InteractiveLeaf } from './components/InteractiveLeaf';
import { MagneticButton } from './components/MagneticButton';
import { BusinessSections } from './components/BusinessSections';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InfoModal } from './components/InfoModal';

export default function App() {
  const [electronicsTab, setElectronicsTab] = useState<ElectronicsTab>('franchisee');
  const [activeModal, setActiveModal] = useState<FooterInfoItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [wordmarkFailed, setWordmarkFailed] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setScrollProgress(pct);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#101010] text-[#F3F0E8]">
      {/* Thin scroll-driven reading progress rail */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#D5FF3F]"
        style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
      />

      <CustomCursor />

      <Navbar onSelectElectronicsTab={setElectronicsTab} />

      <main>
        {/* 1. Hero Section — Editorial Split with Interactive Leaf Centerpiece */}
        <section
          id="home"
          className="editorial-grain relative flex min-h-[100dvh] flex-col justify-center bg-[#101010] pt-20 pb-14 lg:pt-24 lg:pb-16"
        >
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
            {/* Editorial Typography Column */}
            <div className="relative z-10 lg:col-span-5">
              {!wordmarkFailed && (
                <img
                  src={ASSETS.wordmarkIvory}
                  alt="Gleaf Enterprises — Innovate, Invest, Drive"
                  referrerPolicy="no-referrer"
                  onError={() => setWordmarkFailed(true)}
                  className="mb-8 h-16 w-auto object-contain sm:h-20"
                />
              )}

              <h1 className="font-display text-[clamp(2.5rem,4.9vw,5rem)] font-extrabold leading-[0.94] tracking-[-0.035em] text-[#F3F0E8] [text-wrap:balance]">
                Pioneering Growth, Securing Future
              </h1>

              <p className="mt-7 max-w-lg text-base leading-relaxed text-[#F3F0E8]/78 sm:text-lg lg:text-xl">
                Leading Integrated Solutions in Electronics, Fintech and Corporate IT Services
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <MagneticButton
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('about');
                  }}
                  cursorLabel="Explore"
                  className="inline-flex min-h-[50px] items-center gap-3 whitespace-nowrap bg-[#D5FF3F] px-7 py-3 font-mono text-xs font-medium uppercase tracking-widest text-[#101010] transition-colors hover:bg-[#F3F0E8]"
                >
                  Explore Gleaf
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="editorial-link inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-sm font-medium text-[#F3F0E8]/85 transition-colors hover:text-[#D5FF3F]"
                >
                  Contact
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive Photorealistic Leaf Centerpiece */}
            <div className="relative z-10 flex items-center justify-center lg:col-span-7 lg:justify-center">
              <InteractiveLeaf />
            </div>
          </div>
        </section>

        {/* Sections 2 through 8 */}
        <BusinessSections
          electronicsTab={electronicsTab}
          onChangeElectronicsTab={setElectronicsTab}
        />

        {/* Section 9: Contact Form */}
        <ContactSection />
      </main>

      {/* Section 10: Footer */}
      <Footer
        onSelectElectronicsTab={setElectronicsTab}
        onOpenInfo={setActiveModal}
      />

      <InfoModal item={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
