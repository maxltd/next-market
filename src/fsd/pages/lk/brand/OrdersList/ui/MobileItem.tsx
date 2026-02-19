import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { Checkbox } from '@/fsd/shared/ui';
import { SimplePagination } from '@/fsd/shared/ui/SimplePagination';
import { StatusesOrderBrand, StatusOrderBrand } from '@/fsd/shared/ui/Status';
import { Button } from '@/uix/components/buttons';

import { RedactButton } from '../../products/ProductsListPage/components';

import s from './MobileItem.module.scss';

export const MobileItem: FC = () => {
  return (
    <div className={s.wrapper}>
      <div className={s.tableMobile}>
        <div className={s.product}>
          <div className={s.productrow}>
            <Image src="/assets/images/stub.png" width={40} height={40} alt="product image" />

            <Link href="#">{'product.title'}</Link>

            {false && <Checkbox size="sm" checked className={s.productCheckbox} />}
          </div>

          <StatusesOrderBrand status={EOrderStatus.ON_ASSEMBLY} />

          <StatusOrderBrand status="marketplace" />

          <h6>Ретейлер</h6>

          <p>{'Название магазина'}</p>

          <div className={s.productRow}>
            <div>
              <h6>Дата</h6>

              <p>{'Дата создания'}</p>
            </div>

            <div className={s.end}>
              <h6>Итого, руб</h6>

              <p>{'product.unit_price'}</p>
            </div>
          </div>

          <h6>Номер заказа </h6>

          <p>{'Номер заказа'}</p>

          {false && <RedactButton className={s.redact} />}

          <Button preset="secondary" className="special">
            Смотреть заказ
          </Button>
        </div>

        <SimplePagination />
      </div>
    </div>
  );
};
