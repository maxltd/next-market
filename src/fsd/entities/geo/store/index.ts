import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { BASE_API_URL } from '@/fsd/shared/configs/domains';
import { extractRehydrationInfo } from '@/fsd/shared/redux/helpers';

import { IGeoCountry } from '../model/types';

interface IGetCountriesResponse {
  items: IGeoCountry[];
}

export const geoApi = createApi({
  reducerPath: 'geoApi',

  tagTypes: ['Country'],

  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_API_URL}/geo`
  }),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getCountries: build.query<IGetCountriesResponse, void | null>({
      query: () => '/countries',
      providesTags: [{ type: 'Country', id: 'common-list' }]
    })
  })
});

export const { useGetCountriesQuery } = geoApi;
