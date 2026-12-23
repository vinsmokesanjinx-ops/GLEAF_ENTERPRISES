import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, EV_SEGMENTS, scrollToSection } from '../data/siteData';
import { MagneticButton } from './MagneticButton';
import { ParallaxFrame, ScrollReveal } from './ScrollReveal';
import type { ElectronicsTab } from './Navbar';

interface BusinessSectionsProps {
  electronicsTab: ElectronicsTab;
  onChangeElectronicsTab: (tab: ElectronicsTab) => void;
}

export function BusinessSections({
  electronicsTab,
  onChangeElectronicsTab,
}: BusinessSectionsProps) {
  const [selectedEvId, setSelectedEvId] = useState<(typeof EV_SEGMENTS)[number]['id']>('cars');
  const [wordmarkFailed, setWordmarkFailed] = useState(false);

  return (
    <>
      {/* 2. About Gleaf — Warm Ivory editorial surface */}
      <section
        id="about"
        className="scroll-mt-16 bg-[#F3F0E8] text-[#101010] lg:scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-xs tracking-wide text-[#101010]/65">
                  About Gleaf
                </p>
                <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.25rem,5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#101010] [text-wrap:balance]">
                  Bridging innovation for tomorrow's challenges.
                </h2>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#101010]/80 sm:text-xl">
                  Our integrated approach empowers partners across a resilient electronics
                  network, advanced financial technology, secure PMS, and corporate IT
                  infrastructure.
                </p>
              </div>

              {/* Navy wordmark showcase on warm ivory canvas */}
              <div className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-[#101010]/15 pt-10">
                {!wordmarkFailed ? (
                  <img
                    src={ASSETS.wordmarkNavy}
                    alt="Gleaf Enterprises — Innovate, Invest, Drive"
                    referrerPolicy="no-referrer"
                    onError={() => setWordmarkFailed(true)}
                    className="h-24 w-auto object-contain sm:h-28"
                  />
                ) : (
                  <span className="font-display text-3xl font-bold text-[#0B1F4D]">
                    GLEAF ENTERPRISES
                  </span>
                )}

                <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#101010]/65">
                  <span>Electronics</span>
                  <span aria-hidden="true">·</span>
                  <span>Fintech</span>
                  <span aria-hidden="true">·</span>
                  <span>PMS</span>
                  <span aria-hidden="true">·</span>
                  <span>EV</span>
                  <span aria-hidden="true">·</span>
                  <span>Corporate IT</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={120} className="lg:col-span-5">
              <ParallaxFrame
                src={ASSETS.aboutImage}
                alt="Architectural concrete and limestone atrium featuring a living tree in natural daylight"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="min-h-[300px]"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Electronics Franchisee — Obsidian surface with Franchisee/Products switcher */}
      <section
        id="electronics"
        className="scroll-mt-16 bg-[#101010] text-[#F3F0E8] lg:scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1440px] border-t border-[#F3F0E8]/12 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <ScrollReveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-wide text-[#D5FF3F]">
                01 · Electronics
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,5.4vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F3F0E8] [text-wrap:balance]">
                Electronics Franchisee
              </h2>
            </div>

            {/* Interactive switcher synced with Electronics navbar dropdown */}
            <div
              role="tablist"
              aria-label="Electronics views"
              className="inline-flex w-fit border border-[#F3F0E8]/20 bg-[#171717] p-1"
            >
              <button
                type="button"
                role="tab"
                id="electronics-franchisee"
                aria-selected={electronicsTab === 'franchisee'}
                onClick={() => onChangeElectronicsTab('franchisee')}
                className={`min-h-[40px] whitespace-nowrap px-5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  electronicsTab === 'franchisee'
                    ? 'bg-[#D5FF3F] font-medium text-[#101010]'
                    : 'text-[#F3F0E8]/75 hover:text-[#F3F0E8]'
                }`}
              >
                Franchisee
              </button>
              <button
                type="button"
                role="tab"
                id="electronics-products"
                aria-selected={electronicsTab === 'products'}
                onClick={() => onChangeElectronicsTab('products')}
                className={`min-h-[40px] whitespace-nowrap px-5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  electronicsTab === 'products'
                    ? 'bg-[#D5FF3F] font-medium text-[#101010]'
                    : 'text-[#F3F0E8]/75 hover:text-[#F3F0E8]'
                }`}
              >
                Products
              </button>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal className="lg:col-span-8">
              <ParallaxFrame
                src={ASSETS.electronicsImage}
                alt="Modern flagship consumer electronics and smart technology showroom with brushed aluminum display tables"
                aspectClass="aspect-[16/10]"
              />
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="flex flex-col justify-between lg:col-span-4">
              {electronicsTab === 'franchisee' ? (
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#F3F0E8]/55">
                    Franchisee Network
                  </p>
                  <p className="mt-5 text-lg leading-relaxed text-[#F3F0E8]/85 sm:text-xl">
                    Scale globally with our proven network. Integrated supply, training, and
                    operational support across consumer electronics and smart technology hubs.
                  </p>
                  <ul className="mt-8 divide-y divide-[#F3F0E8]/12 border-t border-b border-[#F3F0E8]/12 text-sm text-[#F3F0E8]/75">
                    <li className="py-3.5">Integrated supply chain coordination</li>
                    <li className="py-3.5">Structured partner training programs</li>
                    <li className="py-3.5">Ongoing operational support</li>
                  </ul>
                </div>
              ) : (
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#F3F0E8]/55">
                    Products Overview
                  </p>
                  <p className="mt-5 text-lg leading-relaxed text-[#F3F0E8]/85 sm:text-xl">
                    Curated consumer electronics and smart technology systems distributed
                    through our network of connected technology hubs.
                  </p>
                  <ul className="mt-8 divide-y divide-[#F3F0E8]/12 border-t border-b border-[#F3F0E8]/12 text-sm text-[#F3F0E8]/75">
                    <li className="py-3.5">Consumer electronics hardware</li>
                    <li className="py-3.5">Smart technology hub devices</li>
                    <li className="py-3.5">Connected home and office essentials</li>
                  </ul>
                </div>
              )}

              <div className="mt-10">
                <MagneticButton
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  cursorLabel="Inquire"
                  className="inline-flex min-h-[48px] items-center gap-3 border border-[#D5FF3F] px-6 py-3 font-mono text-xs uppercase tracking-widest text-[#D5FF3F] transition-colors hover:bg-[#D5FF3F] hover:text-[#101010]"
                >
                  Discuss Electronics
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Fintech Solutions — Warm Ivory surface, reversed asymmetric layout */}
      <section
        id="fintech"
        className="scroll-mt-16 bg-[#F3F0E8] text-[#101010] lg:scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="flex flex-col justify-between lg:order-2 lg:col-span-5">
              <div>
                <p className="font-mono text-xs tracking-wide text-[#101010]/65">
                  02 · Fintech
                </p>
                <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#101010] [text-wrap:balance]">
                  Fintech Solutions
                </h2>
                <p className="mt-7 text-lg leading-relaxed text-[#101010]/80 sm:text-xl">
                  Powering modern commerce with secure payments, digital lending platforms,
                  automated risk assessment, and advanced analytics tools.
                </p>

                <div className="mt-10 grid grid-cols-1 gap-x-6 divide-y divide-[#101010]/15 border-t border-b border-[#101010]/15 sm:grid-cols-2 sm:divide-y-0">
                  <div className="py-4 sm:border-b sm:border-[#101010]/15">
                    <span className="font-mono text-xs text-[#101010]/55">01</span>
                    <p className="mt-1 font-medium text-[#101010]">Secure Payments</p>
                  </div>
                  <div className="py-4 sm:border-b sm:border-[#101010]/15">
                    <span className="font-mono text-xs text-[#101010]/55">02</span>
                    <p className="mt-1 font-medium text-[#101010]">Digital Lending Platforms</p>
                  </div>
                  <div className="py-4">
                    <span className="font-mono text-xs text-[#101010]/55">03</span>
                    <p className="mt-1 font-medium text-[#101010]">Automated Risk Assessment</p>
                  </div>
                  <div className="py-4">
                    <span className="font-mono text-xs text-[#101010]/55">04</span>
                    <p className="mt-1 font-medium text-[#101010]">Advanced Analytics Tools</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <MagneticButton
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  cursorLabel="Inquire"
                  className="inline-flex min-h-[48px] items-center gap-3 bg-[#101010] px-6 py-3 font-mono text-xs uppercase tracking-widest text-[#F3F0E8] transition-colors hover:bg-[#D5FF3F] hover:text-[#101010]"
                >
                  Explore Fintech
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="lg:order-1 lg:col-span-7">
              <ParallaxFrame
                src={ASSETS.fintechImage}
                alt="Sleek dark glass digital payment terminal and brushed metal financial hardware on basalt stone"
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                className="min-h-[320px]"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. PMS — Obsidian editorial surface with mandatory market risk disclaimer */}
      <section
        id="pms"
        className="scroll-mt-16 bg-[#101010] text-[#F3F0E8] lg:scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1440px] border-t border-[#F3F0E8]/12 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-6">
              <p className="font-mono text-xs tracking-wide text-[#D5FF3F]">
                03 · Portfolio Management Services
              </p>
              <h2 className="mt-4 font-display text-[clamp(3rem,7vw,6.25rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#F3F0E8]">
                PMS
              </h2>
            </ScrollReveal>

            <ScrollReveal delayMs={80} className="lg:col-span-6">
              <p className="max-w-xl text-xl leading-relaxed text-[#F3F0E8]/85 sm:text-2xl">
                Sophisticated asset management, tailored quantitative strategies, and rigorous
                risk control models.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={120} className="mt-12">
            <ParallaxFrame
              src={ASSETS.pmsImage}
              alt="Institutional portfolio management boardroom with dark walnut table overlooking an evening horizon"
              aspectClass="aspect-[16/9]"
            />
          </ScrollReveal>

          <ScrollReveal delayMs={160} className="mt-10 flex flex-col justify-between gap-8 border-t border-[#F3F0E8]/15 pt-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#D4A431]">
                Risk Disclosure
              </p>
              <p className="mt-2 text-base font-medium text-[#F3F0E8]">
                Investments are subject to market risks. Returns are not guaranteed.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#F3F0E8]/70">
              <span>Asset management</span>
              <span aria-hidden="true">·</span>
              <span>Quantitative strategies</span>
              <span aria-hidden="true">·</span>
              <span>Risk control models</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. EV Vehicle Segments — Warm Ivory surface with Electric Cars, Scooters & Charging */}
      <section
        id="ev"
        className="scroll-mt-16 bg-[#F3F0E8] text-[#101010] lg:scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-wide text-[#101010]/65">
                04 · Electric Mobility
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,5.2vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#101010] [text-wrap:balance]">
                EV Vehicle Segments
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#101010]/75">
              Spanning electric cars, electric scooters, and charging infrastructure designed
              for cleaner everyday movement.
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="mt-12">
            <ParallaxFrame
              src={ASSETS.evImage}
              alt="Electric sedan, minimalist electric scooter, and matte-black charging pedestal under a concrete canopy at dusk"
              aspectClass="aspect-[16/9]"
            />
          </ScrollReveal>

          <div className="mt-10 grid divide-y divide-[#101010]/15 border-t border-b border-[#101010]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {EV_SEGMENTS.map((segment) => {
              const active = selectedEvId === segment.id;
              return (
                <button
                  key={segment.id}
                  type="button"
                  onClick={() => setSelectedEvId(segment.id)}
                  className={`flex flex-col items-start justify-between p-6 text-left transition-colors duration-200 sm:p-8 ${
                    active
                      ? 'bg-[#101010] text-[#F3F0E8]'
                      : 'bg-transparent text-[#101010] hover:bg-[#101010]/[0.04]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-xs ${
                        active ? 'text-[#D5FF3F]' : 'text-[#101010]/55'
                      }`}
                    >
                      {segment.index}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                      {segment.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        active ? 'text-[#F3F0E8]/80' : 'text-[#101010]/75'
                      }`}
                    >
                      {segment.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Corporate IT Services — Obsidian surface */}
      <section
        id="corporate-it"
        className="scroll-mt-16 bg-[#101010] text-[#F3F0E8] lg:scroll-mt-[72px]"
      >
        <div className="mx-auto max-w-[1440px] border-t border-[#F3F0E8]/12 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-xs tracking-wide text-[#D5FF3F]">
                  05 · Corporate IT
                </p>
                <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F3F0E8] [text-wrap:balance]">
                  Corporate IT Services
                </h2>
                <p className="mt-7 text-lg leading-relaxed text-[#F3F0E8]/85 sm:text-xl">
                  Enterprise cloud architecture, cybersecurity infrastructure, managed IT
                  networks, and custom software development tailored for enterprise scaling.
                </p>
              </div>

              <div className="mt-10 divide-y divide-[#F3F0E8]/12 border-t border-b border-[#F3F0E8]/12">
                {[
                  'Enterprise cloud architecture',
                  'Cybersecurity infrastructure',
                  'Managed IT networks',
                  'Custom software development',
                ].map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between py-4 text-sm text-[#F3F0E8]/80"
                  >
                    <span>{item}</span>
                    <span className="font-mono text-xs text-[#D5FF3F]">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="lg:col-span-7">
              <ParallaxFrame
                src={ASSETS.corporateItImage}
                alt="Symmetrical modern enterprise data center corridor with subtle acid-lime and warm architectural lighting"
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                className="min-h-[320px]"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 8. Closing Banner — High-impact Acid Lime canvas */}
      <section className="bg-[#D5FF3F] text-[#101010]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <ScrollReveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-5xl font-display text-[clamp(2.5rem,6.4vw,6.2rem)] font-extrabold leading-[0.94] tracking-[-0.035em] text-[#101010] [text-wrap:balance]">
              Building a Smarter, Greener &amp; Wealthier Tomorrow
            </h2>

            <div className="shrink-0">
              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                cursorLabel="Talk"
                className="inline-flex min-h-[54px] items-center gap-3 whitespace-nowrap bg-[#101010] px-8 py-4 font-mono text-xs font-medium uppercase tracking-widest text-[#F3F0E8] transition-colors hover:bg-[#0B1F4D]"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
