import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';
import { TApiEmptySuccessResponse, TApiSuccessResponse } from '@/fsd/shared/types/http';

import { EUserType } from '../../accounts/model/types';
import { IPasswordUpdateRequest, TAuthJwtResponse } from '../types/types';

interface ISignUpPayload {
  company_title: string;
  city: string;
  email: string;
  type: EUserType;
  password: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',

  baseQuery: getBaseQueryPrivate('/auth'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    signUp: build.mutation<TApiSuccessResponse<TAuthJwtResponse>, ISignUpPayload>({
      query: (body) => ({ url: '/sign-up', method: 'POST', body })
    }),

    passwordRemember: build.mutation<TApiSuccessResponse<TAuthJwtResponse>, { email: string }>({
      query: (body) => ({ url: '/password/remember', method: 'POST', body })
    }),

    storeUserPassword: build.mutation<TApiEmptySuccessResponse, IPasswordUpdateRequest>({
      query: (body) => ({ url: '/password', method: 'PUT', body })
    })
  })
});

export const { useSignUpMutation, usePasswordRememberMutation, useStoreUserPasswordMutation } =
  authApi;
