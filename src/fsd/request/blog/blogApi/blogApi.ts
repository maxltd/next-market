import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { BASE_API_URL } from '@/fsd/shared/configs/domains';
import { extractRehydrationInfo } from '@/fsd/shared/redux/helpers';

import type { IBlog } from '../model';

interface IGetBlogListResponse {
  data: IBlog[];
}

export const blogApi = createApi({
  reducerPath: 'blogApi',

  tagTypes: ['Blog'],

  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_API_URL}/blog/latest`
  }),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getBlog: build.query<IGetBlogListResponse, void>({
      query: () => '',
      providesTags: [{ type: 'Blog', id: 'list' }]
    })
  })
});

export const {} = blogApi;
