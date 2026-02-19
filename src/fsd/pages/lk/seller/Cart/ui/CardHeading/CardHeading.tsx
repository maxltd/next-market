import { FC, useState } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

import { ICartShowcase } from '@/fsd/entities/orders/model/cart';
import { RecycleIcon } from '@/fsd/shared/assets/icons/RecycleIcon';
import { RemovePlate } from '@/fsd/shared/ui/RemovePlate';
import { Button } from '@/uix/components/buttons';
import { formatPriceSimple } from '@/uix/utils/formatters';

import Link from 'next/link';
import s from './CardHeading.module.scss';

interface IProps {
  showcase: ICartShowcase;
  onCheckout?: () => void;
  onDelete?: () => void;
}

export const CardHeading: FC<IProps> = ({ showcase, onCheckout, onDelete }) => {
  const [removable, setRemovable] = useState(false);

  const canMakeOrder = showcase.min_order_sum <= showcase.total_sum;

  return (
    <>
      {!canMakeOrder && <h5 className={s.error}>Оформить заказ пока невозможно</h5>}

      <div className={s.header}>
        <div className={s.infoWrapper}>
          <div className={s.info}>
            <Image
              className={s.avatar}
              src={showcase.logo_file?.path || '/assets/images/stub.png'}
              width={32}
              height={32}
              alt={showcase.shop_name}
            />

            <h5>
              <Link href={`/brands/${showcase.id}`}>{showcase.shop_name}</Link>
            </h5>
          </div>

          <div className={s.pricePlate}>
            {/* <p className={isDiscountPriceExist ? s.previousPrice : ''}>3,19 руб</p> */}
            {/* {Boolean(brandDiscountPrice) && <p>{brandDiscountPrice} руб </p>} */}
            <p>{formatPriceSimple(showcase.total_sum)} руб </p>

            <RecycleIcon className={clsx(s.recycleBtn, s.mobile)} onClick={() => setRemovable(true)} />
          </div>
        </div>

        <div className={s.removeWrapper}>
          {canMakeOrder && (
            <Button onClick={onCheckout} preset="secondary" className={s.btnCheckout}>
              ОФОРМИТЬ ЗАКАЗ ТОЛЬКО ЭТОГО БРЕНДА
            </Button>
          )}

          <RecycleIcon className={clsx(s.recycleBtn, s.desktop)} onClick={() => setRemovable(true)} />
        </div>

        <RemovePlate
          name={showcase.shop_name}
          opened={removable}
          onAgree={() => (onDelete ? onDelete() : setRemovable(false))}
          onDisagree={() => setRemovable(false)}
        />
      </div>
    </>
  );
};
