import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IBrandAccountPublic } from '../../brands/model/types';
import { ICategory } from '../../categories/model/types';
import { IShowcasePublic, IShowcaseShortItem } from '../model/types';

interface IShowcasesResponse {
  success: boolean;
  data: IShowcasePublic[];
}

interface IShowcasesShortResponse {
  success: boolean;
  data: IShowcaseShortItem[];
}

interface IGetBestShowcasesResponse {
  success: boolean;
  data: Array<{
    category_id: string;
    showcases: IShowcasePublic[];
  }>;
}

interface IShowcaseResponse {
  success: boolean;
  data: {
    showcase: IShowcasePublic;
    brandAccount: IBrandAccountPublic;
    categories: ICategory[];
  };
}

export const showcasesPublicApi = createApi({
  reducerPath: 'showcasesPublicApi',
  tagTypes: ['Showcase'],

  baseQuery: getBaseQueryPrivate('/showcases/public'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getShowcasesForCategories: build.query<IShowcasesResponse, string[]>({
      query: (categories) => ({
        url: '/for-categories',
        params: { categories: categories.join('/') }
      }),
      providesTags: [{ type: 'Showcase', id: 'current' }]
    }),

    getPopularShowcases: build.query<IShowcasesResponse, void | null | number>({
      query: (take) => ({ url: '/popular' + (take ? '?take=' + take : '') }),
      providesTags: [{ type: 'Showcase', id: 'current' }]
    }),

    getBestShowcases: build.query<IGetBestShowcasesResponse, void | null>({
      query: () => ({ url: '/best' }),
      providesTags: [{ type: 'Showcase', id: 'current' }]
    }),

    getShowcase: build.query<IShowcaseResponse, string>({
      query: (id) => `/${id}`,
      providesTags: [{ type: 'Showcase', id: 'current' }]
    }),

    searchShowcases: build.query<IShowcasesShortResponse, { search: string; v: number }>({
      query: (q) => `/search?q=${encodeURIComponent(q.search)}&v=${q.v}`
    })
  })
});

export const {
  useGetShowcasesForCategoriesQuery,
  useGetPopularShowcasesQuery,
  useGetBestShowcasesQuery,
  useGetShowcaseQuery,
  useSearchShowcasesQuery
} = showcasesPublicApi;
