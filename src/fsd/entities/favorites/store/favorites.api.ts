import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IEmptySuccessResponse } from '../model/favorites.http';

export const favoritesApi = createApi({
  reducerPath: 'favoritesApi',
  tagTypes: ['Product'],

  baseQuery: getBaseQueryPrivate('/favorites'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    addProductToFavorites: build.mutation<IEmptySuccessResponse, string>({
      query: (productId) => ({ url: `/products/${productId}`, method: 'PUT' }),
      invalidatesTags: [{ type: 'Product' }]
    }),

    deleteProductFromFavorites: build.mutation<IEmptySuccessResponse, string>({
      query: (productId) => ({ url: `/products/${productId}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Product' }]
    })
  })
});

export const { useAddProductToFavoritesMutation, useDeleteProductFromFavoritesMutation } =
  favoritesApi;
