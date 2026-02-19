import { Type } from 'class-transformer';

import { TFile } from '@/uix/types/files';

import { IShowcasePublic } from '../../showcases/model/types';
import { ProductVariantPublicClass } from './product-variant-public.class';

export class ProductPublicClass {
  public id: string = '';

  public category_id: string | null = null;

  public geo_country_produced_id: number | null = null;

  public showcase: IShowcasePublic | null = null;

  public title: string | null = null;

  public description: string | null = null;

  public gallery: TFile[] | null = null;

  public main_photo_file: TFile | null = null;

  public vendor_code: string | null = null;

  public barcode: string | null = null;

  public unit_price: number | null = null;

  public retail_price: number | null = null;

  public rating: number | null = null;

  public has_variants: boolean | null = null;

  public quantity: number = 0;

  public number_of_boxes: number | null = null;

  public in_favorites: boolean = false;

  @Type(() => ProductVariantPublicClass)
  public variants: ProductVariantPublicClass[] | null = null;

  public getVariants() {
    return this.variants?.filter((v) => (this.has_variants ? !v.is_primary : v.is_primary)) ?? [];
  }

  public getTotalQuantity() {
    return this.getVariants().reduce((sum, v) => sum + v.quantity, 0);
  }

  public getUnitPrice(format = false) {
    return this.getVariants()[0].getUnitPrice(format);
  }

  public getRetailPrice(format = false) {
    return this.getVariants()[0].getRetailPrice(format);
  }

  public getMargin(format = false) {
    return this.getVariants()[0].getMargin(format);
  }

  public getShowcaseName() {
    return this.showcase ? this.showcase.shop_name : '';
  }

  public getMainPhotoUrl() {
    return this.main_photo_file?.path || '/assets/images/crop.png';
  }
}
