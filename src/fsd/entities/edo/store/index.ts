import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { BASE_API_URL } from '@/fsd/shared/configs/domains';
import { extractRehydrationInfo } from '@/fsd/shared/redux/helpers';

import { IEdoCompany } from '../model/types';

interface IGetEdoCompaniesResponse {
  list: IEdoCompany[];
}

export const edoApi = createApi({
  reducerPath: 'edoApi',

  tagTypes: ['EdoCompany'],

  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_API_URL}/edo`
  }),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getEdoCompanies: build.query<IGetEdoCompaniesResponse, void>({
      query: () => '/companies',
      providesTags: [{ type: 'EdoCompany', id: 'common-list' }]
    })
  })
});

export const { useGetEdoCompaniesQuery } = edoApi;
