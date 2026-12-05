import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.featured-item', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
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
      id="featured"
      className="bg-[#F7F5F0] text-[#252525] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#25282D]/12">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#6E747B]">
              02 · Featured Editions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-normal text-[#252525]">
              Signature creations in focus.
            </h2>
          </div>
          <p className="text-sm text-[#6E747B] max-w-sm leading-relaxed">
            Three distinct expressions balancing smoked resin, luminous saffron, and cool
            mineral stone.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuredProducts.map((product) => (
            <div key={product.id} className="featured-item">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
