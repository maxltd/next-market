import { FC, useState } from 'react';

import { ReturnBackButton } from '@/fsd/pages/lk/brand/components';
import { ClockIcon } from '@/fsd/shared/assets/icons/ClockIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { CoinsIcon } from '@/fsd/shared/assets/icons/CoinsIcon';
import { PrinterIcon } from '@/fsd/shared/assets/icons/PrinterIcon';
import { ProductsWithDelayModal } from '@/fsd/shared/ui/Modal/ProductsWithDelayModal';

import s from './OrderHeading.module.scss';

interface IProps {
  heading: string;
}

export const OrderHeading: FC<IProps> = ({ heading }) => {
  const [isProductsWithDelayModal, setIsProductsWithDelayModal] = useState(false);

  const handleProductsModalClick = () => {
    setIsProductsWithDelayModal(!isProductsWithDelayModal);
  };

  return (
    <div>
      <ReturnBackButton linkText="Заказы" href="/lk/brand/orders" heading={heading} />

      <div className={s.box}>
        <div className={s.boxItem}>
          <CloseIcon />

          <p>Отменить заказ</p>
        </div>

        <div className={s.boxItem}>
          <PrinterIcon />

          <p>Распечатать</p>
        </div>

        <div className={s.boxItem}>
          <CoinsIcon />

          <p>Вернуть деньги</p>
        </div>

        <div className={s.boxItem} onClick={handleProductsModalClick}>
          <ClockIcon />

          <p>Предупредить о задержке</p>
        </div>
      </div>

      <ProductsWithDelayModal
        opened={isProductsWithDelayModal}
        onClose={handleProductsModalClick}
      />
    </div>
  );
};
