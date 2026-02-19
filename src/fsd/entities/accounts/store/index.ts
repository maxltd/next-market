import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IProfile, IUser } from '../../accounts/model/types';
import { IBrandAccountCategory, IBrandAccountOwned } from '../../brands/model/types';
import { IBuyerAccount, IBuyerAccountCategory } from '../../buyers/model/types';
import { IFile } from '../../files/model/types';

export interface ICurrentAccountResponse {
  data: {
    user: IUser;
    accountBuyer: IBuyerAccount;
    accountBrand?: IBrandAccountOwned;
    categoriesBuyer: IBuyerAccountCategory[];
    categoriesBrand?: IBrandAccountCategory[];
    brandContractFile?: IFile | null;
    profile: IProfile;
  };
}

export const accountApi = createApi({
  reducerPath: 'accountApi',
  tagTypes: ['Account'],

  baseQuery: getBaseQueryPrivate('/account'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getCurrentAccount: build.query<ICurrentAccountResponse, null | void>({
      query: () => '/current',
      providesTags: [{ type: 'Account', id: 'current' }]
    })
  })
});

export const { useGetCurrentAccountQuery } = accountApi;
