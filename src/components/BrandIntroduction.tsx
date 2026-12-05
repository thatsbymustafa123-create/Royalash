import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_ASSETS } from '../config/assets';

gsap.registerPlugin(ScrollTrigger);

export function BrandIntroduction() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.intro-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleExploreClick = () => {
    const target = document.getElementById('collections');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="brand-intro"
      className="bg-[#F0EDE7] text-[#252525] py-20 sm:py-28 lg:py-32 border-b border-[#25282D]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-7">
              <div className="intro-reveal">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="ROYALASH — Mystery in Every Drop, Premium Fragrance House"
                  width={1536}
                  height={1024}
                  className="w-44 sm:w-52 h-auto object-contain mix-blend-multiply -ml-2"
                />
              </div>

              <div className="space-y-5 intro-reveal">
                <p className="text-xs tracking-[0.22em] uppercase text-[#6E747B]">
                  01 · The House
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-normal text-[#252525]">
                  Some things are felt before they are seen.
                </h2>
                <p className="text-[15px] sm:text-base leading-[1.75] text-[#252525]/80 max-w-md">
                  ROYALASH is an independent study in atmosphere, memory, and quiet
                  presence. Each composition is shaped to linger lightly in the air—more
                  impression than announcement, worn as an intimate signature rather than
                  an ornament.
                </p>
              </div>
            </div>

            <div className="intro-reveal pt-2">
              <button
                type="button"
                onClick={handleExploreClick}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#27374D] text-[#F0EDE7] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#25282D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27374D] whitespace-nowrap shrink-0"
              >
                Explore the Collection
              </button>
            </div>
          </div>

          {/* Right still-life image column */}
          <div className="lg:col-span-7 flex flex-col justify-between intro-reveal">
            <div className="relative overflow-hidden bg-[#D9CCB8]/30 aspect-[16/10] lg:aspect-auto lg:flex-1">
              <img
                src={BRAND_ASSETS.products.boisDOmbre}
                alt="ROYALASH Bois d'Ombre sculpted wooden-cap perfume bottle resting against weathered driftwood"
                width={1376}
                height={768}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#6E747B]">
              <span>Sculpted Timber &amp; Crystal Glass</span>
              <span aria-hidden="true">·</span>
              <span>Editorial Still Life</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
