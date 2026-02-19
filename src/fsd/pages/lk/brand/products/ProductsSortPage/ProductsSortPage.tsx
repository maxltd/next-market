import { FC, useState } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../../components';
import { CompleteSteps } from '../../components/CompleteSteps';

import { CheckboxRadioNew } from '@/fsd/shared/ui/CheckboxRadioNew';
import s from './ProductsSortPage.module.scss';

export const ProductsSortPage: FC = () => {
  const [active, setActive] = useState({
    automatic: false,
    handmade: false
  });

  return (
    <CommonBrandLayout>
      <div>
        <CompleteSteps withRow />
      </div>

      <ReturnBackButton
        href="/lk/brand/products"
        linkText="Сортировка продукции для ООО «ЯР.МАРКА»"
        heading="Продукты"
      />

      <div className={s.columns}>
        <div className={s.column}>
          <Title>Сортировка товаров</Title>

          <Text className={s.text}>
            Вы можете выбрать между нашей автоматической оптимизорованной сортировкой или выбрать
            порядок самостоятельно. Новые витрины будут настроены на «Автоматическую оптимизацию»
            через месяц после запуска. С этого моменты данных достаточно, чтобы наш алгоритм
            оптимизовал вашу витрину.
          </Text>
        </div>

        <div className={s.item}>
          <div>
            <CheckboxRadioNew
              onClick={() =>
                setActive({
                  automatic: true,
                  handmade: false
                })
              }
              checked={active.automatic}
              text="Автоматически оптимизированный порядок сортировки"
            />
          </div>

          <CheckboxRadioNew
            onClick={() =>
              setActive({
                automatic: false,
                handmade: true
              })
            }
            checked={active.handmade}
            className={s.checkbox}
            text="Вручную установить порядок сортировки"
          />

          <Button className={`${s.btn} uix-x-button-thirdly uix-x-button-size-m`}>ОБНОВИТЬ</Button>
        </div>
      </div>

      <div className={s.message}>
        <Text style="p5">
          Порядок, в котором ваши продукты отображаются на витрине, автоматически оптимизируется
          системой THE MONO.
          <span>
             Основываясь на покупательском поведении ритейлеров, мы постоянно оптимизируем этот
            заказ. Если вы хотите установить порядок сортировки самостоятельно, вы можете изменить
            настройку выше.
          </span>
        </Text>
      </div>
    </CommonBrandLayout>
  );
};
