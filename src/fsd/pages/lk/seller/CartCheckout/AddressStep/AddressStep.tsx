import { FC } from 'react';

import { AddressItem } from './AddressItem';

import s from './AddressStep.module.scss';

export const AddressStep: FC = () => {
  return (
    <div className={s.wrapper}>
      <AddressItem title="Адрес доставки" formName="address" className={s.item} opened />

      <AddressItem
        title="Другой адрес счета-фактуры"
        formName="address"
        opened={false}
        toggleExpand={() => {}}
      />
    </div>
  );
};
