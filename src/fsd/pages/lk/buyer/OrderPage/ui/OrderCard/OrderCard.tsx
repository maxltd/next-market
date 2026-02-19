import Image from 'next/image';
import Link from 'next/link';
import { FC, useState } from 'react';

import { EOrderStatus, IOrderBuyer } from '@/fsd/entities/orders/model/order';
import { RightArrowIcon } from '@/fsd/shared/assets/icons/RightArrowIcon';
import { OrderDetailsModal } from '@/fsd/shared/ui/Modal/OrderDetailsModal';
import { StatusBills, StatusesOrderBrand } from '@/fsd/shared/ui/Status';
import { formatPriceSimple } from '@/uix/utils/formatters';

import s from './OrderCard.module.scss';

interface IProps {
  order: IOrderBuyer;
}

export const OrderCard: FC<IProps> = ({ order }) => {
  const [isOrderDetailsModalVisible, setIsOrderDetailsModalVisible] = useState(false);
  const [showcaseIdForDetails, setShowcaseIdForDetails] = useState<string | null>(null);

  return (
    <div>
      {order.showcases.map((showcase) => {
        const products = order.products.filter((p) => p.showcase_id === showcase.id);
        const product = products[0];
        const totalSum = products.reduce((sum, p) => sum + (p.unit_price ?? 0) * p.quantity, 0);

        return (
          <div className={s.order} key={showcase.id}>
            <div className={s.orderHeader}>
              <Image
                src={showcase.logo_file?.path || '/assets/images/crop.png'}
                alt=""
                width={32}
                height={32}
              />

              <h5 className={s.title}>{showcase.shop_name}</h5>

              <Link href="/lk/buyer/inbox">Связаться с брендом</Link>

              <StatusesOrderBrand status={order.status} className={s.status} />
            </div>

            <div className={s.orderBody}>
              <div className={s.row}>
                <p className={s.text}>
                  Итого: <span>{formatPriceSimple(totalSum)} руб</span>
                </p>

                <StatusBills status={order.status} />

                <p className={s.text}>
                  {'Ожидаемая доставка: '}

                  <span>
                    {order.status === EOrderStatus.AWAITING_PAYMENT
                      ? 'ожидается оплата'
                      : order.status === EOrderStatus.CANCELED
                        ? 'отмена'
                        : 'оплачен'}
                  </span>
                </p>
              </div>

              <div
                className={s.content}
                onClick={() => {
                  setShowcaseIdForDetails(showcase.id);
                  setIsOrderDetailsModalVisible(true);
                }}
              >
                <Image
                  className={s.img}
                  src={product.main_photo_file?.path || '/assets/images/stub..png'}
                  alt=""
                  width={64}
                  height={64}
                />

                <div className={s.container}>
                  <h5 className={s.title2}>Посмотреть все</h5>

                  <RightArrowIcon className={s.icon} />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {order && (
        <OrderDetailsModal
          showcaseId={showcaseIdForDetails || ''}
          order={order}
          opened={isOrderDetailsModalVisible}
          onClose={() => setIsOrderDetailsModalVisible(false)}
        />
      )}
    </div>
  );
};
