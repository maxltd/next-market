import { createApi } from '@reduxjs/toolkit/query/react';

import { extractRehydrationInfo, getBaseQueryPrivate } from '@/fsd/shared/redux/helpers';

import {
  IMessagePayload,
  IMessageSendResponse,
  IThreadBucketResponse,
  IThreadResponse,
  IThreadsBucketResponse
} from '../model/api';

export const inboxApi = createApi({
  reducerPath: 'inboxApi',
  tagTypes: ['Thread'],

  baseQuery: getBaseQueryPrivate('/inbox'),

  extractRehydrationInfo,

  endpoints: (build) => ({
    getThreads: build.query<IThreadsBucketResponse, void>({
      query: () => '/threads',
      providesTags: [{ type: 'Thread' }]
    }),

    getThread: build.query<IThreadBucketResponse, string>({
      query: (threadId) => `/threads/${threadId}`,
      providesTags: [{ type: 'Thread' }]
    }),

    getThreadWithShowcase: build.mutation<IThreadResponse, string>({
      query: (showcaseId) => ({ url: `/showcase/${showcaseId}`, method: 'POST' }),
      invalidatesTags: [{ type: 'Thread' }]
    }),

    sendMessage: build.mutation<IMessageSendResponse, IMessagePayload>({
      query: (data) => {
        const body = new FormData();

        body.append('message', data.message);

        data.attachments.forEach((f) => {
          body.append('attachments', f);
        });

        return { url: `/messages/${data.thread_id}`, method: 'POST', body };
      },
      invalidatesTags: [{ type: 'Thread' }]
    })
  })
});

export const {
  useGetThreadsQuery,
  useGetThreadQuery,
  useGetThreadWithShowcaseMutation,
  useSendMessageMutation
} = inboxApi;
