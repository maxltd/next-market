import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IProductPublic } from '../model/types';

interface IProductsResponse {
  success: boolean;
  data: IProductPublic[];
}

interface IProductResponse {
  success: boolean;
  data: IProductPublic;
}

export const productsPublicApi = createApi({
  reducerPath: 'productsPublicApi',
  tagTypes: ['Product'],

  baseQuery: getBaseQueryPrivate('/products/public'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getPopularProducts: build.query<IProductsResponse, void>({
      query: () => '/popular',
      providesTags: [{ type: 'Product', id: 'current' }]
    }),

    getProductsOfShowcase: build.query<IProductsResponse, string>({
      query: (id) => `/showcase/${id}`,
      providesTags: [{ type: 'Product', id: 'current' }]
    }),

    getProductOfShowcase: build.query<IProductResponse, { showcaseId: string; productId: string }>({
      query: (p) => `/showcase/${p.showcaseId}/${p.productId}`,
      providesTags: [{ type: 'Product', id: 'current' }]
    })
  })
});

export const {
  useGetPopularProductsQuery,
  useGetProductsOfShowcaseQuery,
  useGetProductOfShowcaseQuery
} = productsPublicApi;
