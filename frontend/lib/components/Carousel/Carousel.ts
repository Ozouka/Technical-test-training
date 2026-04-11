import EmblaCarousel, { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel';

export class Carousel extends HTMLElement {
  private emblaApi?: EmblaCarouselType;

  connectedCallback() {
    const ds = this.dataset;

    const options: EmblaOptionsType = {
      loop: ds.loop === 'true',
      align: (ds.align as EmblaOptionsType['align']) || 'start',
      containScroll: 'trimSnaps',
      breakpoints: {
        '(max-width: 768px)': {
          align: (ds.mobileAlign as EmblaOptionsType['align']) || 'center',
        }
      }
    };

    const viewport = this.querySelector('.carousel-viewport') as HTMLElement;
    if (!viewport) return;

    this.emblaApi = EmblaCarousel(viewport, options);

    this.initSegmentedBar();
  }

  private initSegmentedBar() {
    if (this.dataset.activateDots !== 'true') return;

    const container = this.querySelector('.dots-bar') as HTMLElement;
    if (!container || !this.emblaApi) return;

    const count = this.emblaApi.scrollSnapList().length;

    container.classList.add('gap-1');

    container.innerHTML = Array.from({ length: count })
      .map(() => `
        <button 
          type="button" 
          aria-selected="false" 
          aria-label="Aller au slide"
          class="dot-segment h-[3px] flex-1 rounded-full bg-[#F6F6F6] aria-selected:bg-[#000000] transition-colors duration-300 cursor-pointer"
        ></button>
      `)
      .join('');

    const segments = Array.from(container.querySelectorAll('.dot-segment')) as HTMLElement[];

    const updateSegments = () => {
      const selected = this.emblaApi!.selectedScrollSnap();
      segments.forEach((segment, i) => {
        segment.setAttribute('aria-selected', (i === selected).toString());
      });
    };

    segments.forEach((segment, i) => {
      segment.addEventListener('click', () => this.emblaApi!.scrollTo(i));
    });

    this.emblaApi.on('select', updateSegments);
    this.emblaApi.on('init', updateSegments);
  }

  disconnectedCallback() {
    this.emblaApi?.destroy();
  }
}