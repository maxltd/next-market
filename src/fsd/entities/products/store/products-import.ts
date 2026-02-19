import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

export const productsImportApi = createApi({
  reducerPath: 'productsImportApi',
  tagTypes: ['Product'],

  baseQuery: getBaseQueryPrivate('/products/import'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    uploadProductsImportFiles: build.mutation<{ success: boolean }, { files: File[] }>({
      query(data) {
        const body = new FormData();

        data.files.forEach((f) => {
          body.append('file', f);
        });

        return {
          url: '/upload',
          method: 'POST',
          body
        };
      }
    })
  })
});

export const { useUploadProductsImportFilesMutation } = productsImportApi;
