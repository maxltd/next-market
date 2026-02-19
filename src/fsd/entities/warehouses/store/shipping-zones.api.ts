import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import {
  IShippingZoneRequest,
  IShippingZoneResponse,
  IShippingZonesResponse
} from '../model/shipping-zones.api';

export const shippingZonesApi = createApi({
  reducerPath: 'shippingZonesApi',
  tagTypes: ['ShippingZone'],

  baseQuery: getBaseQueryPrivate('/shipping-zones'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getShippingZones: build.query<IShippingZonesResponse, null | void>({
      query: () => '/',
      providesTags: [{ type: 'ShippingZone' }]
    }),

    storeShippingZone: build.mutation<
      IShippingZoneResponse,
      IShippingZoneRequest & { id?: string | null }
    >({
      query: (body) => ({
        url: body.id ? `/${body.id}` : '/',
        method: body.id ? 'PUT' : 'POST',
        body
      }),
      invalidatesTags: [{ type: 'ShippingZone' }]
    })
  })
});

export const { useGetShippingZonesQuery, useStoreShippingZoneMutation } = shippingZonesApi;
