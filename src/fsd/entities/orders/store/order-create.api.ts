import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IEmptySuccessResponse } from '../model/cart.http';
import {
  IOrderDeliveryRequest,
  IOrderIncompletedResponse,
  IOrderPaymentRequest
} from '../model/order-create.http';

export const orderCreateApi = createApi({
  reducerPath: 'orderCreateApi',
  tagTypes: ['Order'],

  baseQuery: getBaseQueryPrivate('/orders/buyer/create'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getOrder: build.query<IOrderIncompletedResponse, void | null>({
      query: () => '/order',
      providesTags: [{ type: 'Order' }]
    }),

    storeOrderDelivery: build.mutation<IEmptySuccessResponse, IOrderDeliveryRequest>({
      query: (body) => ({ url: '/delivery', method: 'PUT', body }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Order' }])
    }),

    storePaymentType: build.mutation<IEmptySuccessResponse, IOrderPaymentRequest>({
      query: (body) => ({ url: '/payment', method: 'PUT', body }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Order' }])
    }),

    finalizeOrderCreation: build.mutation<IEmptySuccessResponse, void | null>({
      query: () => ({ url: '/finalize', method: 'PUT' })
    })
  })
});

export const {
  useGetOrderQuery,
  useStoreOrderDeliveryMutation,
  useStorePaymentTypeMutation,
  useFinalizeOrderCreationMutation
} = orderCreateApi;
