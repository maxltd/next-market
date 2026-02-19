import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { BASE_API_URL } from '@/fsd/shared/configs/domains';
import { extractRehydrationInfo } from '@/fsd/shared/redux/helpers';

import { IFAQItems } from './types';

interface IGETAccordionListResponse {
  list: IFAQItems[];
}

export const accordionApi = createApi({
  reducerPath: 'accordionApi',

  tagTypes: ['FAQ'],

  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_API_URL}/faq`
  }),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getAccrodion: build.query<IGETAccordionListResponse, void>({
      query: () => '',
      providesTags: [{ type: 'FAQ', id: 'list' }]
    })
  })
});

export const { useGetAccrodionQuery } = accordionApi;
