import { ScrollVideoHero } from './ScrollVideoHero';

interface HeroSectionProps {
  onHeroProgress?: (pastHero: boolean) => void;
}

export function HeroSection({ onHeroProgress }: HeroSectionProps) {
  return (
    <section aria-label="ROYALASH Signature Campaign">
      <ScrollVideoHero onHeroProgress={onHeroProgress} />
    </section>
  );
}
