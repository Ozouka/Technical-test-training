/**
 * Embla Carousel Utility
 * Reusable initialization helper for Embla Carousel instances
 */

console.log("test du embla file")

export interface EmblaOptions {
    loop?: boolean;
    align?: 'start' | 'center' | 'end';
    slidesToScroll?: number;
    dragFree?: boolean;
    containScroll?: 'trimSnaps' | 'keepSnaps';
    skipSnaps?: boolean;
    duration?: number;
    startIndex?: number;
    inViewThreshold?: number;
  }
  
  export interface EmblaInstance {
    scrollPrev: () => void;
    scrollNext: () => void;
    scrollTo: (index: number) => void;
    scrollSnapList: () => number[];
    selectedScrollSnap: () => number;
    on: (event: string, callback: () => void) => void;
    off: (event: string, callback: () => void) => void;
    destroy: () => void;
    reInit: () => void;
    slideNodes: () => HTMLElement[];
    containerNode: () => HTMLElement;
  }
  
  /**
   * Initialize Embla Carousel on a DOM element
   * @param element - The carousel container element
   * @param options - Embla configuration options
   * @returns Embla API instance or null if element not found
   */
  export async function initEmblaCarousel(
    element: HTMLElement | null,
    options: EmblaOptions = {},
  ): Promise<EmblaInstance | null> {
    if (!element) {
      console.warn('[EmblaCarousel] Element not found');
      return null;
    }
  
    try {
      const EmblaCarousel = (await import('embla-carousel')).default;
      const emblaApi = EmblaCarousel(element, options);
      return emblaApi as EmblaInstance;
    } catch (error) {
      console.error('[EmblaCarousel] Failed to initialize:', error);
      return null;
    }
  }
  
  /**
   * Default Embla options for product galleries
   */
  export const defaultProductGalleryOptions: EmblaOptions = {
    loop: false,
    align: 'start',
    slidesToScroll: 1,
    dragFree: false,
    containScroll: 'trimSnaps',
    skipSnaps: false,
    duration: 25,
    startIndex: 0,
  };
  
  /**
   * Default Embla options for general carousels
   */
  export const defaultCarouselOptions: EmblaOptions = {
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    dragFree: false,
    containScroll: 'trimSnaps',
    skipSnaps: false,
    duration: 25,
    startIndex: 0,
  };
  