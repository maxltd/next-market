import Image from 'next/image';
import { FC } from 'react';

import { Checkbox } from '@/fsd/shared/ui';

import s from './CollectionsCreateMobileProduct.module.scss';

interface ICollectionParameters {
  showcaseName: string | null;
  ProductName: string | null;
  imagePath: string | null;
}

export const CollectionsCreateMobileProduct: FC<ICollectionParameters> = ({
  showcaseName,
  ProductName,
  imagePath
}) => (
  <div className={s.wrapper}>
    <div className={s.item}>
      <div className={s.row}>
        <Checkbox />

        <Image
          src={imagePath || '/assets/images/stub.png'}
          width={40}
          height={40}
          alt="product-image"
          className={s.image}
        />

        <div className={s.showcase}>
          <h6> {ProductName}</h6>

          <p> {ProductName}</p>
        </div>
      </div>

      <div className={s.row}>
        <h6>Создан</h6>

        <p>{showcaseName}</p>
      </div>
    </div>
  </div>
);
