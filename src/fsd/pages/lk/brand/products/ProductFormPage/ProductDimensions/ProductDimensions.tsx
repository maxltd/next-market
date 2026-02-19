import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { TFormControllers } from '@/uix/forms/types';

import s from './ProductDimensions.module.scss';

interface IProps {
  controllers: TFormControllers;
}

export const ProductDimensions: FC<IProps> = ({ controllers }) => (
  <section className={s.section}>
    <div className={s.header}>
      <Title type="h5">Размеры продукта</Title>

      <p className={s.text}>Вес и габариты продукта. Установите те параметры, которые возможны</p>
    </div>

    <div className={s.table}>
      <div className={s.inputsRow}>
        <SmartTextField
          label="Масса"
          placeholder="0"
          preset="input"
          suffix="грамм"
          helpText="Масса в граммах"
          controller={controllers.weight}
        />

        <SmartTextField
          label="Длина"
          placeholder="0"
          preset="input"
          suffix="см."
          helpText="Длина в сантиметрах"
          controller={controllers.length}
        />
      </div>

      <div className={s.inputsRow}>
        <SmartTextField
          label="Ширина"
          placeholder="0"
          preset="input"
          suffix="см."
          helpText="Ширина в сантиметрах"
          controller={controllers.width}
        />

        <SmartTextField
          label="Высота"
          placeholder="0"
          preset="input"
          suffix="см."
          helpText="Высота в сантиметрах"
          controller={controllers.height}
        />
      </div>

      <div className={s.inputsRow}>
        <SmartTextField
          label="Диаметр"
          placeholder="0"
          preset="input"
          suffix="см."
          helpText="Диаметр в сантиметрах"
          controller={controllers.diameter}
        />

        <SmartTextField
          label="Объем"
          placeholder="0"
          preset="input"
          suffix="л."
          helpText="Объем в литрах"
          controller={controllers.volume}
        />
      </div>
    </div>
  </section>
);
