import { Type } from 'class-transformer';

import { IShowcaseOwnedItem } from '../../showcases/model/types';
import { ProductPublicClass } from './product-public.class';
import { ProductVariantOwnedClass } from './product-variant-owned.class';
import { EPublishType, IProductVariantRaw } from './types';

export class ProductOwnedClass extends ProductPublicClass {
  public showcase_id: string | null = null;

  public showcase: IShowcaseOwnedItem | null = null;

  public geo_city_produced: string | null = null;

  public shipment_time: string | null = null;

  public weight: number | null = null;

  public length: number | null = null;

  public width: number | null = null;

  public height: number | null = null;

  public diameter: number | null = null;

  public volume: number | null = null;

  public values: string | null = null;

  public publish_type: EPublishType | null = null;

  public variants_raw: IProductVariantRaw[] | null = null;

  @Type(() => ProductVariantOwnedClass)
  public variants: ProductVariantOwnedClass[] | null = null;

  public selling_when_out_of_stock: boolean | null = null;

  public start_shipping_future: boolean | null = null;

  public start_shipping_future_at: string | null = null;

  public isPublished() {
    return Boolean(
      this.publish_type &&
        [EPublishType.PUBLIC, EPublishType.MANUAL_ORDERS].includes(this.publish_type)
    );
  }

  public getFormLink() {
    return `/lk/brand/products/${this.id}`;
  }
}
