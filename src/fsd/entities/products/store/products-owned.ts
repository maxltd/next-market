import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IProductOwned, IProductVariantPayloadItem } from '../model/types';

interface ICommonStatusResponse {
  success: boolean;
  data: IProductOwned;
}

interface IProductsResponse {
  success: boolean;
  data: IProductOwned[];
}

interface IStoreProductPayload {
  id?: string | null;
  publish_type: string;
  title: string | null;
  showcase_id: string | null;
  description: string | null;
  gallery: File[];
  weight: string | null;
  length: string | null;
  width: string | null;
  height: string | null;
  diameter: string | null;
  volume: string | null;
  unit_price: string | null;
  vendor_code: string | null;
  barcode: string | null;
  quantity: string;
  variants_dimension: string | null;
  variants_color: string | null;
  variants_material: string | null;
  variants_other: string | null;
  variants: IProductVariantPayloadItem[];
  retail_price: string | null;
  has_variants: boolean;
  selling_when_out_of_stock: boolean;
  gallery_existed: string | null;
  number_of_boxes: string | null;
  shipment_time: string | null;
  start_shipping_future: boolean | null;
  start_shipping_future_at: string | null;
  geo_country_produced_id: string | null;
  geo_city_produced: string | null;
  category_id: string | null;
  values: string[] | null;
}

export const productsOwnedApi = createApi({
  reducerPath: 'productsOwnedApi',
  tagTypes: ['Product'],

  baseQuery: getBaseQueryPrivate('/products/owned'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getProductsOfShowcase: build.query<IProductsResponse, string>({
      query: (id) => `/showcase/${id}`,
      providesTags: [{ type: 'Product', id: 'current' }]
    }),

    getProductOfShowcase: build.query<
      ICommonStatusResponse,
      { showcaseId: string; productId: string }
    >({
      query: (p) => `/showcase/${p.showcaseId}/${p.productId}`,
      providesTags: [{ type: 'Product', id: 'current' }]
    }),

    getProducts: build.query<IProductsResponse, void | null>({
      query: () => '/',
      providesTags: [{ type: 'Product', id: 'current' }]
    }),

    getProduct: build.query<ICommonStatusResponse, string>({
      query: (productId) => `/${productId}`,
      providesTags: [{ type: 'Product', id: 'current' }]
    }),

    storeProduct: build.mutation<ICommonStatusResponse, IStoreProductPayload>({
      query(data) {
        const body = new FormData();

        body.append('publish_type', data.publish_type);
        body.append('title', data.title ?? '');
        body.append('showcase_id', data.showcase_id ?? '');
        body.append('description', data.description ?? '');
        body.append('weight', data.weight ?? '');
        body.append('length', data.length ?? '');
        body.append('width', data.width ?? '');
        body.append('height', data.height ?? '');
        body.append('diameter', data.diameter ?? '');
        body.append('volume', data.volume ?? '');
        body.append('unit_price', data.unit_price ?? '');
        body.append('vendor_code', data.vendor_code ?? '');
        body.append('barcode', data.barcode ?? '');
        body.append('quantity', data.quantity ?? '');
        body.append('variants_dimension', data.variants_dimension ?? '');
        body.append('variants_color', data.variants_color ?? '');
        body.append('variants_material', data.variants_material ?? '');
        body.append('variants_other', data.variants_other ?? '');
        body.append('retail_price', data.retail_price ?? '');
        body.append('variants', JSON.stringify(data.variants));
        body.append('has_variants', String(data.has_variants));
        body.append('selling_when_out_of_stock', String(data.selling_when_out_of_stock));
        body.append('gallery_existed', data.gallery_existed || '');
        body.append('number_of_boxes', data.number_of_boxes || '');
        body.append('shipment_time', data.shipment_time || '');
        body.append('start_shipping_future', String(data.start_shipping_future));
        body.append('start_shipping_future_at', data.start_shipping_future_at || '');
        body.append('geo_country_produced_id', data.geo_country_produced_id || '');
        body.append('geo_city_produced', data.geo_city_produced || '');
        body.append('category_id', data.category_id || '');
        body.append('values', data.values ? data.values.join(',') : '');

        data.gallery.forEach((f) => {
          body.append('gallery', f);
        });

        return {
          url: data.id ? `/${data.id}` : '/',
          method: data.id ? 'PUT' : 'POST',
          body
        };
      },
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Product', id: 'current' }])
    }),

    deleteProduct: build.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/${id}`, method: 'DELETE' }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Product', id: 'current' }])
    })
  })
});

export const {
  useGetProductsOfShowcaseQuery,
  useGetProductOfShowcaseQuery,
  useGetProductsQuery,
  useGetProductQuery,
  useStoreProductMutation,
  useDeleteProductMutation
} = productsOwnedApi;
