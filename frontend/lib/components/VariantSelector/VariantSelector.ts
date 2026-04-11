interface ProductVariant {
  id: number;
  title: string;
  price: number;
  available: boolean;
  options: string[];
}

interface ProductData {
  variants: ProductVariant[];
}

export class VariantSelector extends HTMLElement {
  private productData?: ProductData;
  private sectionId: string;

  constructor() {
    super();
    this.sectionId = this.dataset.sectionId || '';
  }

  connectedCallback(): void {
    const jsonEl = document.querySelector<HTMLScriptElement>(
      `script[data-product-json="${this.dataset.productId}"]`
    );

    if (!jsonEl?.textContent) return;

    try {
      this.productData = JSON.parse(jsonEl.textContent);
    } catch (e) {
      console.error('[VariantSelector] JSON invalide', e);
      return;
    }

    this.addEventListener('change', this.onVariantChange.bind(this));
  }

  private onVariantChange(e: Event): void {
    const target = e.target as HTMLInputElement;
    if (target.name !== 'id-option') return; 

    const variantId = Number(target.value);
    const variant = this.productData?.variants.find(v => v.id === variantId);

    if (variant) {
      this.updateVariant(variant);
    }
  }

  private updateVariant(variant: ProductVariant): void {
    const masterInput = document.querySelector<HTMLInputElement>(
      `input[name="id"][form="product-form-${this.sectionId}"]`
    );
    if (masterInput) masterInput.value = String(variant.id);

    const newUrl = new URL(window.location.href);
    newUrl.searchParams.set('variant', String(variant.id));
    window.history.replaceState({}, '', newUrl.toString());

    const priceFormatted = this.formatMoney(variant.price);
    
    const mainPrice = document.querySelector(`[data-price-main="${this.sectionId}"]`);
    if (mainPrice) mainPrice.textContent = priceFormatted;

    this.updateAtcButton(variant, priceFormatted);

    this.dispatchEvent(new CustomEvent('variant:changed', {
      bubbles: true,
      detail: variant
    }));
  }

  private updateAtcButton(variant: ProductVariant, priceFormatted: string): void {
    const btn = document.getElementById(`ProductSubmitButton-${this.sectionId}`) as HTMLButtonElement;
    if (!btn) return;

    const btnText = btn.querySelector('span');
    if (!btnText) return;

    if (variant.available) {
      btn.disabled = false;
      btnText.textContent = `Ajouter au panier | ${priceFormatted}`;
    } else {
      btn.disabled = true;
      btnText.textContent = 'Indisponible';
    }
  }

  private formatMoney(cents: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    }).format(cents / 100);
  }
}

if (!customElements.get('variant-selector')) {
  customElements.define('variant-selector', VariantSelector);
}