import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';
import { TApiEmptySuccessResponse, TApiSuccessResponse } from '@/fsd/shared/types/http';

import { IBuyerProfile } from '../model/buyer-profile';
import {
  IBuyerAccountRequest,
  IBuyerCompanyRequest,
  IEmailSettingsRequest
} from '../model/buyer-profile.http';

export const buyerProfileOwnedApi = createApi({
  reducerPath: 'buyerProfileOwnedApi',
  tagTypes: ['Account'],

  baseQuery: getBaseQueryPrivate('/buyer/profile/owned'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getAccountInfo: build.query<TApiSuccessResponse<IBuyerProfile>, void>({
      query: () => '/',
      providesTags: [{ type: 'Account' }]
    }),

    storeProfileEmailSettings: build.mutation<TApiEmptySuccessResponse, IEmailSettingsRequest>({
      query: (body) => ({ url: '/email-settings', method: 'POST', body })
    }),

    storeCompanyInfo: build.mutation<TApiEmptySuccessResponse, IBuyerCompanyRequest>({
      query: (body) => ({ url: '/company', method: 'PUT', body }),
      invalidatesTags: [{ type: 'Account' }]
    }),

    storeAccountInfo: build.mutation<TApiEmptySuccessResponse, IBuyerAccountRequest>({
      query: (body) => ({ url: '/account', method: 'PUT', body }),
      invalidatesTags: [{ type: 'Account' }]
    })
  })
});

export const {
  useGetAccountInfoQuery,
  useStoreProfileEmailSettingsMutation,
  useStoreCompanyInfoMutation,
  useStoreAccountInfoMutation
} = buyerProfileOwnedApi;
