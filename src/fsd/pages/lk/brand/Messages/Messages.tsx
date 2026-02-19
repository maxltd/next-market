import dayjs from 'dayjs';
import Link from 'next/link';
import { FC, useEffect, useState } from 'react';

import { useGetThreadsQuery } from '@/fsd/entities/inbox/store/inbox.api';
import { MobileFilter } from '@/fsd/shared/ui/MobileFilter';
import {
  MobileFilterDropdownCreateDate,
  MobileFilterDropdownSortBy
} from '@/fsd/shared/ui/MobileFilterDropdown';
import { MobileFilterDropdownStatus } from '@/fsd/shared/ui/MobileFilterDropdown/ui/MobileFilterDropdownStatus/MobileFilterDropdownStatus';
import { MobilePagination } from '@/fsd/shared/ui/MobilePagination/MobilePagination';
import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps, ReturnBackButton } from '../components';
import { MobileItem } from './ui/MobileItem';

import s from './Messages.module.scss';

export const Messages: FC = () => {
  const [isMobileFilterOpened, setIsMobileFilterOpened] = useState(false);

  const { data: threadsData, refetch: refetchThreads } = useGetThreadsQuery();

  const threads = threadsData?.data;

  useEffect(() => {
    const interval = setInterval(() => {
      refetchThreads();
    }, 30000);

    return () => {
      clearInterval(interval);
    };
  }, [refetchThreads]);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.table}>
        <div className={s.heading}>
          <ReturnBackButton
            className={s.returnBackButton}
            linkText="Панель приборов"
            heading="Сообщения"
            href="/lk/brand"
          />

          <Button className="uix-x-button-thirdly" href="/lk/brand/referrals/invite-system" element={Link}>
            ПРИГЛАСИТЬ РИТЕЙЛЕРОВ
          </Button>
        </div>

        <div className={s.tableHeading}>
          <InputSearch placeholder="Поиск диалогов и сообщений" />
        </div>

        <table className={s.chattable}>
          <thead>
            <tr>
              <th>Розничный магазин</th>

              <th>Сообщение</th>

              <th></th>
            </tr>
          </thead>

          <tbody>
            {threads?.map((thread) => (
              <tr key={thread.thread.id}>
                <td>{thread.collocutorBrandAccount?.company_title}</td>

                <td className={s.message}>
                  <h3>{thread.thread.last_message}</h3>

                  <p>{dayjs(thread.thread.created_at).format('D MMMM')} </p>
                </td>

                <td className={s.button}>
                  <Button preset="secondaryLink" href={`/lk/brand/inbox/${thread.thread.id}`}>
                    перейти
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={s.mobileTable}>
        <div className={s.inputSearchWrapper}>
          <InputSearch placeholder="Напишите что-нибудь" />
        </div>

        <MobileFilter className={s.filterMobile} onClick={() => setIsMobileFilterOpened(true)} />

        <CommonMobileFilterLayout
          opened={isMobileFilterOpened}
          onClick={() => setIsMobileFilterOpened(false)}
        >
          <MobileFilterDropdownStatus />

          <MobileFilterDropdownCreateDate />

          <MobileFilterDropdownSortBy />
        </CommonMobileFilterLayout>

        {threads?.map((thread) => (
          <MobileItem
            key={thread.thread.id}
            name={thread.collocutorBrandAccount?.company_title || ''}
            message={thread.thread.last_message || ''}
            time={dayjs(thread.thread.created_at).format('D MMMM')}
            dialogLink={`/lk/brand/inbox/${thread.thread.id}`}
          />
        ))}

        {false && <MobilePagination />}
      </div>
    </CommonBrandLayout>
  );
};
