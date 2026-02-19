import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { BASE_API_URL } from '@/fsd/shared/configs/domains';
import { extractRehydrationInfo } from '@/fsd/shared/redux/helpers';

import { IreviewsItems } from './types';

interface IGetReviewsListResponse {
  list: IreviewsItems[];
}

export const reviewsApi = createApi({
  reducerPath: 'reviewsApi',
  tagTypes: ['Reviews'],

  baseQuery: fetchBaseQuery({
    baseUrl: `${BASE_API_URL}/reviews/public`
  }),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getReviews: build.query<IGetReviewsListResponse, void>({
      query: () => '',
      providesTags: [{ type: 'Reviews', id: 'list' }]
    })
  })
});

export const { useGetReviewsQuery } = reviewsApi;
