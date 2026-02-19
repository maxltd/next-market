import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IBankAccount } from '../model/types';

interface IGetBankAccountsResponse {
  items: IBankAccount[];
}

interface IGetBankAccountResponse extends IBankAccount {}

interface ICommonStatusResponse {
  success: boolean;
  bankAccount?: IBankAccount | null;
}

export interface ICreateBankAccountPayload
  extends Pick<
    IBankAccount,
    | 'current_account_number'
    | 'bank_bik'
    | 'bank_name'
    | 'correspondent_bank_account'
    | 'cardholder_name'
  > {}

interface IUpdateBankAccountPayload extends ICreateBankAccountPayload, Pick<IBankAccount, 'id'> {}

export const financesApi = createApi({
  reducerPath: 'financesApi',
  tagTypes: ['BankAccount'],

  baseQuery: getBaseQueryPrivate('/finances'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getBankAccounts: build.query<IGetBankAccountsResponse, null | void>({
      query: () => '/bank-accounts',
      providesTags: [{ type: 'BankAccount', id: 'current' }]
    }),

    getBankAccount: build.query<IGetBankAccountResponse, string>({
      query: (id) => `/bank-accounts/${id}`,
      providesTags: [{ type: 'BankAccount', id: 'current' }]
    }),

    createBankAccount: build.mutation<ICommonStatusResponse, ICreateBankAccountPayload>({
      query(body) {
        return {
          url: '/bank-accounts',
          method: 'POST',
          body
        };
      },
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'BankAccount', id: 'current' }])
    }),

    updateBankAccount: build.mutation<ICommonStatusResponse, IUpdateBankAccountPayload>({
      query(body) {
        return {
          url: `/bank-accounts/${body.id}`,
          method: 'POST',
          body
        };
      },
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'BankAccount', id: 'current' }])
    })
  })
});

export const {
  useGetBankAccountsQuery,
  useGetBankAccountQuery,
  useCreateBankAccountMutation,
  useUpdateBankAccountMutation
} = financesApi;
