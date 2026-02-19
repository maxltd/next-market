import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { ICategory } from '../model/types';

interface IGetCategorieListResponse {
  data: ICategory[];
}

interface IGetCategoriesMetaResponse {
  data: {
    categories: ICategory[];
    allFound: boolean;
  };
}

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  tagTypes: ['Category'],

  baseQuery: getBaseQueryPrivate('/categories'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getPublicCategories: build.query<IGetCategorieListResponse, void>({
      query: () => '/public',
      providesTags: [{ type: 'Category', id: 'public-list' }]
    }),

    getBrandBusinessCategories: build.query<IGetCategorieListResponse, void>({
      query: () => '/brand/business-categories',
      providesTags: [{ type: 'Category', id: 'brand-business-list' }]
    }),

    getBuyerBusinessCategories: build.query<IGetCategorieListResponse, void>({
      query: () => '/buyer/business-categories',
      providesTags: [{ type: 'Category', id: 'buyer-business-list' }]
    }),

    getBuyerFavoritesCategories: build.query<IGetCategorieListResponse, void>({
      query: () => '/buyer/favorites-categories',
      providesTags: [{ type: 'Category', id: 'buyer-favorites-list' }]
    }),

    getCategoriesMeta: build.query<IGetCategoriesMetaResponse, string[]>({
      query: (categories) => ({ url: '/meta', params: { categories: categories.join('/') } }),
      providesTags: [{ type: 'Category', id: 'meta' }]
    })
  })
});

export const {
  useGetPublicCategoriesQuery,
  useGetBrandBusinessCategoriesQuery,
  useGetBuyerBusinessCategoriesQuery,
  useGetBuyerFavoritesCategoriesQuery,
  useGetCategoriesMetaQuery
} = categoriesApi;
