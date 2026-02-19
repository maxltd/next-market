import { EUserType } from '../../accounts/model/types';
import { IFile } from '../../files/model/types';

enum EThreadType {
  DIRECT = 'direct',
  MAILING = 'mailing'
}

interface IMessage {
  id: string;
  user_id: string;
  attachments: IFile[] | null;
  message: string;
  created_at: string;
}

export interface IThread {
  id: string;
  owner_id: string;
  collocutor_id: string;
  owner_showcase_id: string | null;
  collocutor_showcase_id: string | null;
  has_unread: boolean;
  last_message: string | null;
  type: EThreadType;
  owner_type: EUserType;
  collocutor_type: EUserType;
  created_at: string;
  last_message_at: string | null;
  messages?: IMessage[] | null;
}
