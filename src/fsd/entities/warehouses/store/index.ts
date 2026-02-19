import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { IWarehouse } from '../model/types';

interface IGetWarehousesResponse {
  items: IWarehouse[];
}

interface ICommonStatusResponse {
  success: boolean;
  warehouse?: IWarehouse | null;
}

export interface ICreateWarehousePayload
  extends Pick<
    IWarehouse,
    | 'name'
    | 'street'
    | 'house_number'
    | 'postcode'
    | 'city'
    | 'geo_country_id'
    | 'nds_number'
    | 'ogrn'
    | 'inn'
    | 'is_main_delivery_address'
    | 'is_primary_warehouse'
  > {}

interface IUpdateWarehousePayload extends ICreateWarehousePayload, Pick<IWarehouse, 'id'> {}

interface IGetWarehouseResponse extends IWarehouse {}

export const warehousesApi = createApi({
  reducerPath: 'warehousesApi',
  tagTypes: ['Warehouse'],

  baseQuery: getBaseQueryPrivate('/warehouses'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getWarehouses: build.query<IGetWarehousesResponse, null | void>({
      query: () => '/',
      providesTags: [{ type: 'Warehouse', id: 'current' }]
    }),

    getWarehouse: build.query<IGetWarehouseResponse, string>({
      query: (id) => `/${id}`,
      providesTags: [{ type: 'Warehouse', id: 'current' }]
    }),

    createWarehouse: build.mutation<ICommonStatusResponse, ICreateWarehousePayload>({
      query(body) {
        return {
          url: '/',
          method: 'POST',
          body
        };
      },
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Warehouse', id: 'current' }])
    }),

    updateWarehouse: build.mutation<ICommonStatusResponse, IUpdateWarehousePayload>({
      query(body) {
        return {
          url: `/${body.id}`,
          method: 'POST',
          body
        };
      },
      invalidatesTags: (_, error) => (error ? [] : [{ type: 'Warehouse', id: 'current' }])
    })
  })
});

export const {
  useGetWarehousesQuery,
  useGetWarehouseQuery,
  useCreateWarehouseMutation,
  useUpdateWarehouseMutation
} = warehousesApi;
