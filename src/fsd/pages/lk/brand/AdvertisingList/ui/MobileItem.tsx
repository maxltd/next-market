import { FC } from 'react';

import { StatusBar, TStatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { Button } from '@/uix/components/buttons';
import s from './MobileItem.module.scss';

interface Iprops {
  date: string;
  messagesSent: number;
  messagesRead: string;
  conversion: string;
  statusText: string;
  status: TStatusBar;
}

export const MobileItem: FC<Iprops> = ({
  date,
  messagesSent,
  messagesRead,
  conversion,
  statusText,
  status
}) => (
  <div className={s.table}>
    <div className={s.row}>
      <h5>Дата</h5>

      <p>{date}</p>
    </div>

    <div className={s.row}>
      <h5>Отправлено сообщений</h5>

      <p>{messagesSent}</p>
    </div>

    <div className={s.row}>
      <h5>% прочитанных</h5>

      <p>{messagesRead}</p>
    </div>

    <div className={s.row}>
      <h5>Конверсия в заказ</h5>

      <p>{conversion}</p>
    </div>

    <div className={s.column}>
      <div className={s.interiorRow}>
        <h5>Статус</h5>

        <StatusBar text={statusText} status={status} />
      </div>

      <Button className="uix-x-button-secondary uix-x-button-size-m">Посмотреть сообщение</Button>
    </div>
  </div>
);
