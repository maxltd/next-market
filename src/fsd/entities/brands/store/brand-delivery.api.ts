import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import { ICommonStatusResponse } from '../model/http';

interface IDeliverySettingsRequest {
  delivery_dispatch_time: string | null;
  delivery_preferred_label_size: string | null;
  logo: File | null;
  image: File | null;
}

export const brandDeliveryApi = createApi({
  reducerPath: 'brandDeliveryApi',

  baseQuery: getBaseQueryPrivate('/brand/delivery'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    storeDeliverySettings: build.mutation<ICommonStatusResponse, IDeliverySettingsRequest>({
      query(data) {
        const body = new FormData();

        body.append('delivery_dispatch_time', data.delivery_dispatch_time ?? '');
        body.append('delivery_preferred_label_size', data.delivery_preferred_label_size ?? '');

        if (data.logo) {
          body.append('logo', data.logo);
        }

        if (data.image) {
          body.append('image', data.image);
        }

        return {
          url: '/settings',
          method: 'POST',
          body
        };
      }
    })
  })
});

export const { useStoreDeliverySettingsMutation } = brandDeliveryApi;
