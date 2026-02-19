import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { ICommonStatusResponse } from '../model/http';

interface IContractFormRequest {
  email_for_accounting: string;
  contract_file_id: string | null;
}

interface IUploadContractResponse {
  file_id: string | null;
  success: boolean;
}

export const brandContractApi = createApi({
  reducerPath: 'brandContractApi',
  tagTypes: ['Account'],

  baseQuery: getBaseQueryPrivate('/brand/contract'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    storeContractForm: build.mutation<ICommonStatusResponse, IContractFormRequest>({
      query: (body) => ({ url: '/', method: 'POST', body })
    }),

    uploadContract: build.mutation<IUploadContractResponse, FormData>({
      query: (body) => ({ url: '/file', method: 'POST', body })
    })
  })
});

export const { useStoreContractFormMutation, useUploadContractMutation } = brandContractApi;
