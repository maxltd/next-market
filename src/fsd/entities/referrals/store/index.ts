import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IReferralLinkResponse } from '../model/referral-link.http';

export const referralsApi = createApi({
  reducerPath: 'referralsApi',
  tagTypes: ['Referral'],

  baseQuery: getBaseQueryPrivate('/referrals'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getReferralLink: build.query<IReferralLinkResponse, void>({
      query: () => '/link'
    }),

    createReferralFastInvitation: build.mutation<{ success: boolean }, { email: string }>({
      query: (body) => ({ url: '/fast-invitation', method: 'POST', body })
    })
  })
});

export const { useGetReferralLinkQuery, useCreateReferralFastInvitationMutation } = referralsApi;
