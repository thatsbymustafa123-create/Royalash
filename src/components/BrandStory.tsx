import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_ASSETS } from '../config/assets';

gsap.registerPlugin(ScrollTrigger);

const STORY_PILLARS = [
  {
    index: '01.',
    title: 'Personal Identity',
    body: 'A fragrance does not mask the wearer; it clarifies presence through restraint, skin chemistry, and quiet proportion.',
  },
  {
    index: '02.',
    title: 'Emotional Memory',
    body: 'Scent bypasses language, holding moments—rain on dark stone, warm cedar at dusk, lingering spice—long after a room empties.',
  },
  {
    index: '03.',
    title: 'Deliberate Craft',
    body: 'Balanced from opening lift to dry-down trail, each composition values clarity of structure over volume.',
  },
];

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="bg-[#F0EDE7] text-[#252525] py-20 sm:py-28 lg:py-32 border-b border-[#25282D]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left editorial photography composition */}
          <div className="lg:col-span-6 story-reveal flex flex-col justify-between">
            <div className="relative overflow-hidden bg-[#25282D] aspect-[16/10] lg:aspect-auto lg:flex-1">
              <img
                src={BRAND_ASSETS.products.obsidianMist}
                alt="ROYALASH Obsidian Mist flacon suspended among dark sculpted basalt stones"
                width={1376}
                height={768}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="mt-4 text-xs text-[#6E747B]">
              Mineral Contrast · Study in Light &amp; Shadow
            </p>
          </div>

          {/* Right brand narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-10">
            <div className="space-y-5 story-reveal">
              <p className="text-xs tracking-[0.22em] uppercase text-[#6E747B]">
                04 · Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-normal text-[#252525]">
                Beyond fragrance. Into memory.
              </h2>
              <p className="text-[15px] sm:text-base leading-[1.75] text-[#252525]/80">
                ROYALASH was conceived around a simple conviction: true luxury whispers.
                Rather than chasing fleeting intensity, our house composes fragrances that
                unfold slowly—revealing warmth, shadow, and stillness across hours.
              </p>
            </div>

            <div className="divide-y divide-[#25282D]/12 border-t border-b border-[#25282D]/12 story-reveal">
              {STORY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-2.5">
                    <span className="text-xs tabular-nums text-[#6E747B]">
                      {pillar.index}
                    </span>
                    <h3 className="font-serif text-xl font-normal text-[#252525]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm leading-relaxed text-[#6E747B]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
