import { AnyAction } from '@reduxjs/toolkit';
import type { BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { signOut } from 'next-auth/react';
import { HYDRATE } from 'next-redux-wrapper';

import { BASE_API_URL } from '@/fsd/shared/configs/domains';

export const extractRehydrationInfo = (
  action: AnyAction,
  { reducerPath }: { reducerPath: string }
) => {
  if (action.type === HYDRATE) {
    return action.payload[reducerPath];
  }
};

export const getBaseQueryPrivate = (baseUrl: string) => {
  const baseQuery = fetchBaseQuery({
    baseUrl: BASE_API_URL + baseUrl,

    prepareHeaders(headers, api) {
      const state = api.getState() as { auth: { accessToken: string } };
      const token = state?.auth?.accessToken;

      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }

      return headers;
    }
  });

  const cb: BaseQueryFn = async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);

    if (result.error && result.error.status === 401 && typeof window !== 'undefined') {
      signOut();
    }

    return result;
  };

  return cb;
};
