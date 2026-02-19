import { IBrandAccountPublic } from '../../brands/model/types';
import { IBuyerAccountPublic } from '../../buyers/model/types';
import { IShowcasePublic } from '../../showcases/model/types';
import { IThread } from './inbox';

interface IThreadBucket {
  thread: IThread;
  ownerShowcase: IShowcasePublic | null;
  collocutorShowcase: IShowcasePublic | null;
  ownerBuyerAccount: IBuyerAccountPublic | null;
  collocutorBuyerAccount: IBuyerAccountPublic | null;
  ownerBrandAccount: IBrandAccountPublic | null;
  collocutorBrandAccount: IBrandAccountPublic | null;
}

export interface IThreadsBucketResponse {
  success: boolean;
  data: IThreadBucket[];
}

export interface IThreadBucketResponse {
  success: boolean;
  data: IThreadBucket;
}

export interface IThreadResponse {
  success: boolean;
  data: IThread;
}

export interface IMessageSendResponse {
  success: boolean;
}

export interface IMessagePayload {
  thread_id: string;
  attachments: File[];
  message: string;
}
