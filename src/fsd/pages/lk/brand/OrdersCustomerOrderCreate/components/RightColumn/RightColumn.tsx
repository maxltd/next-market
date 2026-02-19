import Link from 'next/link';
import { FC } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { Steps } from './Steps/Steps';

import s from './RightColumn.module.scss';

export const RightColumn: FC = ({}) => (
  <>
    <Box>
      <div className={s.item}>
        <Title type="h6">Broadway, г.Омск</Title>

        <Text style="p6">Магазин одежды/обуви</Text>

        <Text style="p6">Электронная почта: сeo@themono.ru</Text>

        <Text style="p6">2 физических магазина | 3-5 интернет-магазинов</Text>

        <div className={s.divider} />
      </div>

      <div className={s.item}>
        <div className={s.itemFlex}>
          <Title type="h6">Сведения о компании</Title>

          <Text style="p6" className={s.underlineText}>
            Редактировать
          </Text>
        </div>

        <Text style="p6">Регистрационный номер: 1095543033431</Text>

        <Text style="p6">Номер EORI: GB1095543033431</Text>

        <Text style="p6">2 https://brushnikabrand.com/</Text>

        <Text style="p6" className={s.underlineText}>
          показать номер телефона
        </Text>

        <div className={s.divider} />
      </div>

      <div className={s.item}>
        <div className={s.itemFlex}>
          <Link href="/lk/brand/delivery">Адрес доставки</Link>

          <Text style="p6" className={s.underlineText}>
            Редактировать
          </Text>
        </div>

        <Text style="p6">Бродвей</Text>

        <Text style="p6">Данил Оллен</Text>

        <Text style="p6">ул.Ленина д.5, пом. подвальное 1</Text>

        <Text style="p6">644099, г.Омск</Text>

        <Text style="p6">Российская Федерация</Text>

        <div className={s.divider} />
      </div>

      <div className={s.btns}>
        <Button preset="secondaryLink" href={'/lk/brand/orders/customer-form'}>
          Связаться
        </Button>

        <Button preset="secondaryLink" href={'#'}>
          О клиенте
        </Button>

        <Button preset="secondaryLink" href={'/lk/brand/orders/order-created'}>
          Создать заказ
        </Button>
      </div>
    </Box>

    <Steps currentStep={2} />
  </>
);
