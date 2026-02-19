import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import {
  ICartProductsRequest,
  ICartResponse,
  ICartShortResponse,
  ICheckoutCartRequest,
  IEmptySuccessResponse
} from '../model/cart.http';

export const cartApi = createApi({
  reducerPath: 'cartApi',
  tagTypes: ['Cart'],

  baseQuery: getBaseQueryPrivate('/cart'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getCart: build.query<ICartResponse, void | null>({
      query: () => '/',
      providesTags: [{ type: 'Cart' }]
    }),

    getShortCart: build.query<ICartShortResponse, void | null>({
      query: () => '/short',
      providesTags: [{ type: 'Cart' }]
    }),

    addProductsToCart: build.mutation<IEmptySuccessResponse, ICartProductsRequest>({
      query: (body) => ({ url: '/products', method: 'POST', body }),
      invalidatesTags: [{ type: 'Cart' }]
    }),

    editProductsInCart: build.mutation<IEmptySuccessResponse, ICartProductsRequest>({
      query: (body) => ({ url: '/products', method: 'PUT', body }),
      invalidatesTags: [{ type: 'Cart' }]
    }),

    deleteProductFromCart: build.mutation<IEmptySuccessResponse, string>({
      query: (productVariantId) => ({ url: `/products/${productVariantId}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Cart' }]
    }),

    deleteProductsOfShowcaseFromCart: build.mutation<IEmptySuccessResponse, string>({
      query: (showcaseId) => ({ url: `/showcases/${showcaseId}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Cart' }]
    }),

    checkoutCart: build.mutation<IEmptySuccessResponse, ICheckoutCartRequest>({
      query: (body) => ({ url: '/checkout', method: 'PUT', body }),
      invalidatesTags: [{ type: 'Cart' }]
    })
  })
});

export const {
  useGetCartQuery,
  useGetShortCartQuery,
  useAddProductsToCartMutation,
  useEditProductsInCartMutation,
  useDeleteProductFromCartMutation,
  useDeleteProductsOfShowcaseFromCartMutation,
  useCheckoutCartMutation
} = cartApi;
