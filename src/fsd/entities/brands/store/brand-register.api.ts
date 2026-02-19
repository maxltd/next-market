import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { ICommonStatusResponse } from '../model/http';
import { EAnnualTurnoverAvg, ERangeSaleCountries, ERetailersCount } from '../model/types';

interface IRegisterCategoriesRequest {
  categories: string[];
}

interface IRegisterRetailersCountRequest {
  range_sale_countries: ERangeSaleCountries;
  retailers_current_count: ERetailersCount;
}

interface IRegisterAnnualTurnoverRequest {
  annual_turnover_btb_avg: EAnnualTurnoverAvg;
  annual_turnover_btc_avg: EAnnualTurnoverAvg;
}

interface IRegisterAboutRequest {
  name: string;
  surname: string;
  phone: string;
  email: string;
  site: string;
}

interface IRegisterCompanyDetailsRequest {
  company_inn: string;
  company_name: string;
  company_legal_address: string;
  company_use_edo: boolean;
  edo_company_id: string | null;
}

interface IRegisterCompanyAddressRequest {
  address_same_as_legal: boolean;
  address_postal_code: string | null;
  address_city: string | null;
  delivery_address: string | null;
  delivery_address_comment: string | null;
}

export const brandRegisterApi = createApi({
  reducerPath: 'brandRegisterApi',

  baseQuery: getBaseQueryPrivate('/brand/register'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    storeRegisterBusinessCategories: build.mutation<
      ICommonStatusResponse,
      IRegisterCategoriesRequest
    >({
      query: (body) => ({ url: '/business-categories', method: 'POST', body })
    }),

    storeRegisterRetailersCount: build.mutation<
      ICommonStatusResponse,
      IRegisterRetailersCountRequest
    >({
      query: (body) => ({ url: '/retailers-count', method: 'POST', body })
    }),

    storeRegisterAnnualTurnover: build.mutation<
      ICommonStatusResponse,
      IRegisterAnnualTurnoverRequest
    >({
      query: (body) => ({ url: '/annual-turnover', method: 'POST', body })
    }),

    storeRegisterAbout: build.mutation<ICommonStatusResponse, IRegisterAboutRequest>({
      query: (body) => ({ url: '/about', method: 'POST', body })
    }),

    storeRegisterCompanyDetails: build.mutation<
      ICommonStatusResponse,
      IRegisterCompanyDetailsRequest
    >({
      query: (body) => ({ url: '/company-details', method: 'POST', body })
    }),

    storeRegisterCompanyAddress: build.mutation<
      ICommonStatusResponse,
      IRegisterCompanyAddressRequest
    >({
      query: (body) => ({ url: '/company-address', method: 'POST', body })
    })
  })
});

export const {
  useStoreRegisterBusinessCategoriesMutation,
  useStoreRegisterRetailersCountMutation,
  useStoreRegisterAnnualTurnoverMutation,
  useStoreRegisterAboutMutation,
  useStoreRegisterCompanyDetailsMutation,
  useStoreRegisterCompanyAddressMutation
} = brandRegisterApi;
