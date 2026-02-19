import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { ICategory } from '../../categories/model/types';
import { IShowcaseOwnedItem } from '../model/types';

interface ICommonStatusResponse {
  success: boolean;
  data: IShowcaseOwnedItem;
}

interface IGetShowcasesResponse {
  success: boolean;
  data: IShowcaseOwnedItem[];
}

interface IGetCategoriesResponse {
  success: boolean;
  data: ICategory[];
}

interface IGetShowcaseResponse {
  success: boolean;
  data: IShowcaseOwnedItem;
}

interface IUpdateCommonShopDataPayload {
  id: string;
  shop_name: string;
  description: string;
  short_brand_description: string;
}

interface IUpdateMediaDataPayload {
  id: string;
  logo?: File | null;
  banner?: File | null;
  miniature?: File | null;
}

interface IUpdateShowcaseDataPayload extends IUpdateCommonShopDataPayload, IUpdateMediaDataPayload {
  gallery: File[];
  galleryExisted: string[];
  certificatesExisted: string[];
  in_promotions: boolean;
}

interface IAddShowcaseCertificatePayload {
  showcase_id: string;
  certificate_type: string | null;
  certificate?: File | null;
  number: string | null;
  valid_from: string | null;
  valid_to: string | null;
  all_products: boolean | null;
}

interface ICreateShowcasePayload {
  shop_name: string;
  description: string;
}

const fillFormDataFiles = (form: FormData, data: IUpdateMediaDataPayload) => {
  if (data.logo) {
    form.append('logo', data.logo);
  }

  if (data.banner) {
    form.append('banner', data.banner);
  }

  if (data.miniature) {
    form.append('miniature', data.miniature);
  }

  return form;
};

export const showcasesOwnedApi = createApi({
  reducerPath: 'showcasesOwnedApi',
  tagTypes: ['Showcase'],

  baseQuery: getBaseQueryPrivate('/showcases/owned'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getShowcases: build.query<IGetShowcasesResponse, void | null>({
      query: () => '/',
      providesTags: [{ type: 'Showcase', id: 'current' }]
    }),

    getShowcase: build.query<IGetShowcaseResponse, string>({
      query: (id) => `/${id}`,
      providesTags: [{ type: 'Showcase', id: 'current' }]
    }),

    getShowcaseCategories: build.query<IGetCategoriesResponse, string>({
      query: (id) => ({ url: `/${id}/categories` }),
      providesTags: [{ type: 'Showcase', id: 'current' }]
    }),

    updateCommonShopData: build.mutation<ICommonStatusResponse, IUpdateCommonShopDataPayload>({
      query: (body) => ({ url: `/${body.id}/common-shop-data`, method: 'POST', body }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Showcase', id: 'current' }])
    }),

    updateMediaData: build.mutation<ICommonStatusResponse, IUpdateMediaDataPayload>({
      query: (data) => ({
        url: `/${data.id}/media-data`,
        method: 'POST',
        body: fillFormDataFiles(new FormData(), data)
      }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Showcase', id: 'current' }])
    }),

    updateShowcaseData: build.mutation<ICommonStatusResponse, IUpdateShowcaseDataPayload>({
      query(data) {
        const body = new FormData();

        body.append('shop_name', data.shop_name);
        body.append('description', data.description);
        body.append('short_brand_description', data.short_brand_description);
        body.append('galleryExisted', data.galleryExisted.join(','));
        body.append('certificatesExisted', data.certificatesExisted.join(','));
        body.append('in_promotions', String(data.in_promotions));

        fillFormDataFiles(body, data);

        data.gallery.forEach((f) => {
          body.append('gallery', f);
        });

        return {
          url: `/${data.id}`,
          method: 'PUT',
          body
        };
      },
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Showcase', id: 'current' }])
    }),

    addShowcaseCertificate: build.mutation<ICommonStatusResponse, IAddShowcaseCertificatePayload>({
      query(data) {
        const body = new FormData();

        body.append('certificate_type', data.certificate_type || '');
        body.append('number', data.number || '');
        body.append('valid_from', data.valid_from || '');
        body.append('valid_to', data.valid_to || '');
        body.append('all_products', String(data.all_products));

        if (data.certificate) {
          body.append('certificate', data.certificate);
        }

        return {
          url: `/${data.showcase_id}/certificate`,
          method: 'POST',
          body
        };
      },
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Showcase', id: 'current' }])
    }),

    createShowcase: build.mutation<ICommonStatusResponse, ICreateShowcasePayload>({
      query: (body) => ({ url: '/', method: 'POST', body }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Showcase', id: 'current' }])
    }),

    publishShowcase: build.mutation<ICommonStatusResponse, string>({
      query: (id) => ({ url: `/${id}/publish`, method: 'POST' }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Showcase', id: 'current' }])
    })
  })
});

export const {
  useGetShowcasesQuery,
  useGetShowcaseQuery,
  useGetShowcaseCategoriesQuery,
  useUpdateCommonShopDataMutation,
  useUpdateMediaDataMutation,
  useUpdateShowcaseDataMutation,
  useAddShowcaseCertificateMutation,
  useCreateShowcaseMutation,
  usePublishShowcaseMutation
} = showcasesOwnedApi;
