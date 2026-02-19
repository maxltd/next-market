import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useState } from 'react';

import { EShowcaseStatus } from '@/fsd/entities/showcases/model/types';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { PencilIcon } from '@/fsd/shared/assets/icons/PencilIcon';
import { CommonTwoColumns } from '@/fsd/shared/ui/CommonTwoColumns';
import { StatusBar } from '@/fsd/widgets/StatusBar/StatusBar';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { NewShowcaseModal } from '@/fsd/widgets/showcase/NewShowcaseModal';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps } from '../../components/CompleteSteps';
import { ReturnBackButton } from '../../components/ReturnBackButton';

import s from './ShowcasesPage.module.scss';

export const ShowcasesPage: FC = () => {
  const router = useRouter();
  const { data: showcasesData } = useGetShowcasesQuery();

  const [newShowcaseModalVisible, setNewShowcaseModalVisible] = useState<boolean>(false);

  const showcases = showcasesData ? showcasesData.data : [];

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.header}>
        <ReturnBackButton linkText="Настройки" heading="Настройки" href="/lk/brand/settings" />

        <Button
          preset="primarySolid"
          className="desktop-button"
          onClick={() => setNewShowcaseModalVisible(true)}
        >
          НОВАЯ ВИТРИНА
        </Button>

        <Button
          preset="secondary"
          className="mobile-button"
          onClick={() => setNewShowcaseModalVisible(true)}
        >
          НОВАЯ ВИТРИНА
        </Button>
      </div>

      <CommonTwoColumns
        title="Витрины"
        discription="Если вы продаете несколько брендов, вы можете создать отдельные витрины с разными продуктами и индивидуальными заголовками."
        boxheading="Витрины"
        className={s.columns}
      >
        <div className={s.showcase_table__content}>
          <div className={s.showcase_table__td}>
            <p className={s.shop}>Магазин</p>

            <p className={s.status}>Статус</p>
          </div>

          {showcases.map((showcase) => (
            <div className={s.showcase_table__list_item} key={showcase.id}>
              <p className={s.showcase_table__list_text}>{showcase.shop_name}</p>

              {showcase.status === EShowcaseStatus.DRAFT && (
                <StatusBar className={s.statusBar} status="decline" text="не опубликована" />
              )}

              {showcase.status === EShowcaseStatus.WAITING_APPROVE && (
                <StatusBar className={s.statusBar} status="paid" text="на проверке" />
              )}

              {showcase.status === EShowcaseStatus.PUBLISHED && (
                <StatusBar className={s.statusBar} status="delivered" text="опубликована" />
              )}

              <Button
                preset="secondarySm"
                className="special"
                element={Link}
                href={`/lk/brand/showcases/${showcase.id}`}
              >
                РЕДАКТИРОВАТЬ
              </Button>
            </div>
          ))}
        </div>
      </CommonTwoColumns>

      <div className={s.mobileTable}>
        {showcases.map((showcase) => (
          <div className={s.product} key={showcase.id}>
            <h6>Магазин</h6>

            <p>{showcase.shop_name}</p>

            <PencilIcon
              className={s.pencilIcon}
              onClick={() => router.push(`/lk/brand/showcases/${showcase.id}`)}
            />

            <StatusBar status="decline" text="не оплачен" />
          </div>
        ))}
      </div>

      <NewShowcaseModal
        opened={newShowcaseModalVisible}
        onClose={(showcase) => {
          setNewShowcaseModalVisible(false);

          if (showcase) {
            router.push(`/lk/brand/showcases/${showcase.id}`);
          }
        }}
      />
    </CommonBrandLayout>
  );
};
