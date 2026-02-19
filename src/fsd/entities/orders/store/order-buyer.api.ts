import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { ICartProductsRequest, IEmptySuccessResponse } from '../model/cart.http';
import { IOrderBuyerListResponse, IOrderBuyerResponse } from '../model/order-buyer.http';

export const orderBuyerApi = createApi({
  reducerPath: 'orderBuyerApi',
  tagTypes: ['Order'],

  baseQuery: getBaseQueryPrivate('/orders/buyer'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getOrders: build.query<IOrderBuyerListResponse, void | null>({
      query: () => '/',
      providesTags: [{ type: 'Order' }]
    }),

    getOrderInfo: build.query<IOrderBuyerResponse, string>({
      query: (orderId) => `/order/${orderId}`,
      providesTags: [{ type: 'Order' }]
    }),

    checkOrderExists: build.query<IEmptySuccessResponse, string>({
      query: (id) => `/order/${id}/exists`
    }),

    updateOrderProducts: build.mutation<
      IEmptySuccessResponse,
      { orderId: string; body: ICartProductsRequest }
    >({
      query: ({ orderId, body }) => ({ url: `/order/${orderId}`, method: 'PUT', body }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Order' }])
    }),

    cancelOrder: build.mutation<IEmptySuccessResponse, string>({
      query: (orderId) => ({ url: `/order/${orderId}`, method: 'DELETE' }),
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Order' }])
    })
  })
});

export const {
  useGetOrdersQuery,
  useGetOrderInfoQuery,
  useUpdateOrderProductsMutation,
  useCancelOrderMutation
} = orderBuyerApi;
