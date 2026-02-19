import Image from 'next/image';
import { FC, useState } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { CommonRedactButton } from '@/fsd/shared/ui/CommonRedactButton/CommonRedactButton';
import { PayDetailsModal } from '@/fsd/shared/ui/Modal/PayDetailsModal/PayDetailsModal';

import s from './MobileItem.module.scss';

interface Iprops {
  productImage: string;
  productName: string;
  description: string;
  vendorСode: string;
  solution: string;
  inStock: string;
  reserved: string;
  price: string;
}

export const MobileItem: FC<Iprops> = ({
  productImage,
  productName,
  description,
  vendorСode,
  solution,
  inStock,
  reserved,
  price
}) => {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive((active) => !active);
  };

  return (
    <div className={s.table}>
      <div className={s.row}>
        <div className={s.product}>
          <Image src={productImage} alt="category-image" width={40} height={40} />

          <div>
            <h5>{productName}</h5>

            <p className={s.description}>{description}</p>
          </div>
        </div>

        <Checkbox size="sm" />
      </div>

      <div className={s.row}>
        <div>
          <h5>Артикль</h5>

          <p>{vendorСode}</p>
        </div>

        <div>
          <h5>В наличии</h5>

          <p className={s.count}>{inStock}</p>
        </div>
      </div>

      <div className={s.column}>
        <h5>Решение</h5>

        <p>{solution}</p>
      </div>

      <div className={s.column}>
        <div className={s.row}>
          <div>
            <h5>Зарезервировано</h5>

            <p>{reserved}</p>
          </div>

          <div>
            <h5>Цена</h5>

            <p>{price}</p>
          </div>
        </div>

        <CommonRedactButton onClickRedact={handleClick} />
      </div>

      <PayDetailsModal opened={active} onClose={handleClick} />
    </div>
  );
};
