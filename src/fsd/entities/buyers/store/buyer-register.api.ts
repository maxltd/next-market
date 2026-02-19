import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';
import { TApiEmptySuccessResponse, TApiSuccessResponse } from '@/fsd/shared/types/http';

import {
  IBuyerShopsCount,
  IBuyerTotalMonthPurchaseSum,
  IBuyerTotalOnlinePurchases
} from '../model/types';

interface IStoreRegisterBusinessCategoriesPayload {
  categories: string[];
}

interface IStoreRegisterShopsCountPayload {
  offline_shops_count: IBuyerShopsCount;
  online_shops_count: IBuyerShopsCount;
}

interface IStoreRegisterPurchasesPayload {
  total_month_purchase_sum: IBuyerTotalMonthPurchaseSum;
  total_online_purchases: IBuyerTotalOnlinePurchases;
}

interface IStoreRegisterAboutPayload {
  name: string;
  surname: string;
  phone: string;
  email: string;
  site: string;
}

interface IStoreRegisterCompanyDetailsPayload {
  company_inn: string;
  company_name: string;
  company_legal_address: string;
  company_use_edo: boolean;
  edo_company_id: string | null;
}

interface IStoreRegisterDeliveryDetailsPayload {
  delivery_postal_code: string | null;
  delivery_city: string | null;
  delivery_address: string | null;
  delivery_address_comment: string | null;
}

interface IStoreRegisterFavoriteCategoriesPayload {
  categories: string[];
}

export const buyerRegisterApi = createApi({
  reducerPath: 'buyerRegisterApi',

  baseQuery: getBaseQueryPrivate('/buyer/register'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    storeRegisterBusinessCategories: build.mutation<
      TApiEmptySuccessResponse,
      IStoreRegisterBusinessCategoriesPayload
    >({
      query: (body) => ({ url: '/business-categories', method: 'POST', body })
    }),

    storeRegisterShopsCount: build.mutation<
      TApiEmptySuccessResponse,
      IStoreRegisterShopsCountPayload
    >({
      query: (body) => ({ url: '/shops-count', method: 'POST', body })
    }),

    storeRegisterPurchases: build.mutation<
      TApiEmptySuccessResponse,
      IStoreRegisterPurchasesPayload
    >({
      query: (body) => ({ url: '/purchases', method: 'POST', body })
    }),

    storeRegisterAbout: build.mutation<TApiEmptySuccessResponse, IStoreRegisterAboutPayload>({
      query: (body) => ({ url: '/about', method: 'POST', body })
    }),

    storeRegisterCompanyDetails: build.mutation<
      TApiEmptySuccessResponse,
      IStoreRegisterCompanyDetailsPayload
    >({
      query: (body) => ({ url: '/company-details', method: 'POST', body })
    }),

    storeRegisterDeliveryDetails: build.mutation<
      TApiEmptySuccessResponse,
      IStoreRegisterDeliveryDetailsPayload
    >({
      query: (body) => ({ url: '/delivery-details', method: 'POST', body })
    }),

    storeRegisterFavoriteCategories: build.mutation<
      TApiSuccessResponse<number>,
      IStoreRegisterFavoriteCategoriesPayload
    >({
      query: (body) => ({ url: '/favorite-categories', method: 'POST', body })
    })
  })
});

export const {
  useStoreRegisterBusinessCategoriesMutation,
  useStoreRegisterShopsCountMutation,
  useStoreRegisterPurchasesMutation,
  useStoreRegisterAboutMutation,
  useStoreRegisterCompanyDetailsMutation,
  useStoreRegisterDeliveryDetailsMutation,
  useStoreRegisterFavoriteCategoriesMutation
} = buyerRegisterApi;
