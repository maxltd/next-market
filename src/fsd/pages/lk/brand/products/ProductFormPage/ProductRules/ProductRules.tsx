import { FC } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { TFormControllers } from '@/uix/forms/types';

import { deliveryDispatchTimeOptions } from '../../../delivery/DeliveryFormPage';

import s from './ProductRules.module.scss';

interface IProps {
  controllers: TFormControllers;
}

export const ProductRules: FC<IProps> = ({ controllers }) => {
  return (
    <section className={s.section}>
      <div className={s.header}>
        <Title type="h5">Правила продукта</Title>

        <p className={s.text}>
          Укажите некоторые общие правила, которые должны применяться к вашему продукту
        </p>
      </div>

      <div className={s.table}>
        <SmartTextField
          label="Количество в коробке"
          placeholder="0"
          type="number"
          hideNumberArrows
          preset="input"
          controller={controllers.number_of_boxes}
        />

        <DropdownSimple
          preset="default"
          label="Время отгрузки (выполнения заказа)"
          placeholder="1-3 дня"
          controller={controllers.shipment_time}
          options={deliveryDispatchTimeOptions}
        />

        <Checkbox
          size="sm"
          label="Начать доставку в будущем"
          checked={!!controllers.start_shipping_future.value}
          onChange={(e) => {
            controllers.start_shipping_future.onChange(e.target.value);
          }}
        />

        {controllers.start_shipping_future.value && (
          <>
            <SmartTextField
              type="date"
              preset="input"
              controller={controllers.start_shipping_future_at}
            />

            <p className={s.greencard}>
              Товары с будущей датой видны и могут быть заказаны клиентами. На странице товара
              клиент будет четко проинформирован о том, что товар будет доставлен только в будущем.
            </p>
          </>
        )}
      </div>
    </section>
  );
};
