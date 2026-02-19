import { formatPriceSimple } from '@/uix/utils/formatters';

export class ProductVariantPublicClass {
  public id: string = '';

  public unit_price: number | null = null;

  public retail_price: number | null = null;

  public quantity: number = 0;

  public vendor_code: string | null = null;

  public weight: number | null = null;

  public length: number | null = null;

  public width: number | null = null;

  public height: number | null = null;

  public diameter: number | null = null;

  public volume: number | null = null;

  public size: string | null = null;

  public color: string | null = null;

  public material: string | null = null;

  public other: string | null = null;

  public is_primary: boolean = false;

  public is_deleted: boolean = false;

  public created_at: string = '';

  public propsToString(separator = ', ') {
    return [this.size, this.color, this.material, this.other]
      .filter(Boolean)
      .map((v) => (v as string).replace(/ /g, '&nbsp;'))
      .join(separator);
  }

  public getUnitPrice(format = false) {
    const price = this.unit_price ?? 0;

    return format ? formatPriceSimple(price) : price;
  }

  public getRetailPrice(format = false) {
    const price = this.retail_price ?? 0;

    return format ? formatPriceSimple(price) : price;
  }

  public getMargin(format = false) {
    if (this.unit_price === null || this.retail_price === null) {
      return null;
    }

    const margin = this.retail_price / this.unit_price;

    return format
      ? new Intl.NumberFormat('ru-RU', {
          maximumFractionDigits: 2
        }).format(margin)
      : margin;
  }
}
