import { useRouter } from 'next/router';
import { FC } from 'react';

import { CreditCardIcon } from '@/fsd/shared/assets/icons/CreditCardIcon';
import { TruckDeliveryIcon } from '@/fsd/shared/assets/icons/TruckDeliveryIcon';
import { Button } from '@/uix/components/buttons';
import { getQueryStringParam } from '@/uix/utils/router';

import s from './BackgroundFooter.module.scss';

export const BackgroundFooter: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid') ?? '0';

  return (
    <div className={s.backgroundFooter}>
      <div className={s.delivery}>
        <div>
          <TruckDeliveryIcon />

          <p className={s.text}>Доставка напрямую от бренда (± 1-3 дня)</p>
        </div>

        <div>
          <CreditCardIcon />

          <p className={s.text}>Нет минимальной суммы заказа</p>
        </div>
      </div>

      <div className={s.buttons}>
        <Button preset="secondaryLink" href={`/lk/brand/showcases/${uid}/preview`}>
          Каталог
        </Button>

        <Button preset="primarySolidLink" href={`/lk/brand/showcases/${uid}/preview/about`}>
          О бренде
        </Button>
      </div>
    </div>
  );
};
