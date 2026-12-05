/**
 * Centralized ROYALASH Media Asset Mapping
 *
 * - Reference video (inspiration only, never rendered in production):
 *   /assets/aistudio/From_Klickpin.com-..._a14441c3.mp4
 * - Official supplied hero animation source:
 *   /assets/aistudio/Perfume_branding_and_image_editing_449fffd5__1__76036f9a.mp4
 *   Re-encoded with all-intra keyframes for smooth GSAP ScrollTrigger scrubbing
 *   and portrait-reframed for mobile viewports.
 */
export const BRAND_ASSETS = {
  logo: '/assets/aistudio/royalash_logo_c2bd5cb8.png',
  hero: {
    desktopVideo: '/assets/media/royalash-hero-desktop.mp4',
    desktopFallbackVideo:
      '/assets/aistudio/Perfume_branding_and_image_editing_449fffd5__1__76036f9a.mp4',
    mobileVideo: '/assets/media/royalash-hero-mobile.mp4',
    desktopPoster: '/assets/media/royalash-hero-poster-desktop.jpg',
    mobilePoster: '/assets/media/royalash-hero-poster-mobile.jpg',
  },
  products: {
    noirSovereign: '/assets/aistudio/Perfume_branding_and_image_editing_902d2a27_fd7b05ab.jpg',
    ambreLumiere: '/assets/aistudio/Perfume_branding_and_image_editing_b85337dc_b388f142.jpg',
    boisDOmbre: '/assets/aistudio/Perfume_branding_and_image_editing_f207d288_b9eea968.jpg',
    obsidianMist: '/assets/aistudio/Perfume_product_branding_and_edi__4dad5d14_2b9700b4.jpg',
    irisNocturne: '/src/assets/images/royalash_floral_iris_bottle_1796411444003.jpg',
  },
} as const;
