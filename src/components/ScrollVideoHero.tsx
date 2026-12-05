import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { BRAND_ASSETS } from '../config/assets';
import { BRAND_META } from '../config/navigation';

gsap.registerPlugin(ScrollTrigger);

interface ScrollVideoHeroProps {
  onHeroProgress?: (pastHero: boolean) => void;
}

export function ScrollVideoHero({ onHeroProgress }: ScrollVideoHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [videoFailed, setVideoFailed] = useState(false);
  const [useFallbackSource, setUseFallbackSource] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleResize = () => setIsMobile(mobileQuery.matches);
    const handleMotion = () => setReducedMotion(motionQuery.matches);

    handleResize();
    handleMotion();

    mobileQuery.addEventListener('change', handleResize);
    motionQuery.addEventListener('change', handleMotion);
    return () => {
      mobileQuery.removeEventListener('change', handleResize);
      motionQuery.removeEventListener('change', handleMotion);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    // Reload when switching between desktop and portrait mobile streams
    setVideoFailed(false);
    video.load();
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    const overlay = overlayRef.current;
    const veil = veilRef.current;
    const progressBar = progressBarRef.current;

    if (!container) return;

    if (reducedMotion) {
      const trigger = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          onHeroProgress?.(self.progress > 0.72);
        },
      });
      return () => trigger.kill();
    }

    let targetTime = 0;
    let duration = 8;

    const handleLoadedMetadata = () => {
      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
        try {
          if (video.currentTime === 0) {
            video.currentTime = 0.001;
          }
        } catch {
          // Ignore seek before buffer ready
        }
      }
    };

    if (video) {
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      if (video.readyState >= 1) {
        handleLoadedMetadata();
      }
    }

    const tick = () => {
      if (!video || videoFailed || video.readyState < 2 || video.seeking) return;
      const diff = targetTime - video.currentTime;
      if (Math.abs(diff) > 0.012) {
        const next = video.currentTime + diff * 0.24;
        const clamped = Math.min(Math.max(0.001, next), Math.max(0.1, duration - 0.04));
        try {
          video.currentTime = clamped;
        } catch {
          // Ignore transient seek errors while buffering
        }
      }
    };

    const ctx = gsap.context(() => {
      gsap.ticker.add(tick);

      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: '+=210%',
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;

          // Map 0 -> 0.86 of scroll progress across full video duration so final frame settles briefly
          const videoProgress = Math.min(1, p / 0.86);
          targetTime = videoProgress * Math.max(0.1, duration - 0.04);

          if (progressBar) {
            progressBar.style.transform = `scaleX(${Math.min(1, p)})`;
          }

          // Subtle editorial lockup settle and fade as transition begins
          if (overlay) {
            const fade = p < 0.72 ? 1 : Math.max(0, 1 - (p - 0.72) / 0.18);
            overlay.style.opacity = String(fade);
            overlay.style.transform = `translate3d(0, ${Math.min(18, p * 22)}px, 0)`;
          }

          // Smooth cinematic veil bridging dark hero into warm ivory homepage
          if (veil) {
            const veilOpacity = p < 0.82 ? 0 : Math.min(1, (p - 0.82) / 0.18);
            veil.style.opacity = String(veilOpacity);
          }

          onHeroProgress?.(p > 0.88);
        },
        onLeave: () => onHeroProgress?.(true),
        onEnterBack: () => onHeroProgress?.(false),
      });
    }, containerRef);

    const handleResizeRefresh = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResizeRefresh);

    return () => {
      window.removeEventListener('resize', handleResizeRefresh);
      if (video) {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      }
      gsap.ticker.remove(tick);
      ctx.revert();
    };
  }, [isMobile, reducedMotion, videoFailed, onHeroProgress]);

  const handleSkipIntro = () => {
    const intro = document.getElementById('brand-intro');
    if (intro) {
      intro.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const activePoster = isMobile
    ? BRAND_ASSETS.hero.mobilePoster
    : BRAND_ASSETS.hero.desktopPoster;

  const activeVideoSrc = isMobile
    ? BRAND_ASSETS.hero.mobileVideo
    : useFallbackSource
    ? BRAND_ASSETS.hero.desktopFallbackVideo
    : BRAND_ASSETS.hero.desktopVideo;

  return (
    <div
      ref={containerRef}
      id="hero"
      className="relative w-full h-[100svh] min-h-[580px] bg-[#25282D] overflow-hidden"
    >
      {/* Responsive video / poster composition */}
      <div className="absolute inset-0 w-full h-full">
        {!reducedMotion && !videoFailed ? (
          <video
            ref={videoRef}
            key={activeVideoSrc}
            src={activeVideoSrc}
            poster={activePoster}
            muted
            playsInline
            preload="auto"
            aria-label="ROYALASH signature black flacon illuminated by warm light and drifting mist"
            onError={() => {
              if (!isMobile && !useFallbackSource) {
                setUseFallbackSource(true);
              } else {
                setVideoFailed(true);
              }
            }}
            className="w-full h-full object-cover object-center select-none pointer-events-none"
          />
        ) : (
          <img
            src={activePoster}
            alt="ROYALASH Noir Sovereign flacon in dramatic studio lighting"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center select-none pointer-events-none"
          />
        )}

        {/* Measured cinema scrim preserving central bottle visibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#25282D]/55 via-transparent to-[#25282D]/90 pointer-events-none"
        />
      </div>

      {/* Subtle editorial typography overlay positioned away from bottle core */}
      <div
        ref={overlayRef}
        className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col justify-end pb-10 sm:pb-14 pointer-events-none"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-md space-y-2.5">
            <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#D9CCB8]">
              {BRAND_META.name} · Haute Parfumerie
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-normal text-[#F0EDE7] tracking-[-0.01em]">
              {BRAND_META.tagline}
            </h1>
          </div>

          <div className="flex items-center gap-6 pointer-events-auto">
            {!reducedMotion && (
              <div className="flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#F0EDE7]/80">
                <span>Scroll to unveil</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#D9CCB8]" aria-hidden="true" />
              </div>
            )}

            <button
              type="button"
              onClick={handleSkipIntro}
              className="text-xs tracking-[0.16em] uppercase text-[#D9CCB8] hover:text-[#F0EDE7] border-b border-[#D9CCB8]/40 hover:border-[#F0EDE7] pb-0.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9CCB8] whitespace-nowrap shrink-0"
            >
              Enter House
            </button>
          </div>
        </div>
      </div>

      {/* Minimal hairline scroll progress line along bottom */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F0EDE7]/10 z-20"
        >
          <div
            ref={progressBarRef}
            className="h-full bg-[#D9CCB8] origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      )}

      {/* Smooth cinematic veil into the ivory editorial homepage */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="absolute inset-0 z-15 pointer-events-none bg-gradient-to-b from-[#25282D]/60 via-[#25282D]/85 to-[#F0EDE7]"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
