import { Carousel } from '../lib/components/Carousel';
import { VariantSelector } from '../lib/components/VariantSelector/VariantSelector';
import '../tailwind.css';
import Alpine from 'alpinejs';

document.addEventListener('DOMContentLoaded', () => {
    customElements.define('carousel-component', Carousel);
    customElements.define('variant-selector', VariantSelector);
});


Alpine.start();
