import { FC } from 'react';

import { ChevronDownIcon } from '@/fsd/shared/assets/icons/ChevronDownIcon';
import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import { OrderItem } from '../components';
import { OrdersCustomerOrderCreateLayout } from '../components/OrdersCustomerOrderCreateLayout/OrdersCustomerOrderCreateLayout';

import { Product } from '@/fsd/entities/products/ui/Product';
import s from './OrdersCustomerOrderCreate1.module.scss';

export const OrdersCustomerOrderCreate1: FC = () => (
  <CommonBrandLayout>
    <OrdersCustomerOrderCreateLayout>
      <OrderItem compensationText={false} />

      <Box className={s.box}>
        <div className={s.boxHeading}>
          <Text>Cоздать отгрузку*</Text>

          <ChevronDownIcon />
        </div>

        <div className={s.subheading}>
          <Product />

          <SmartTextField className={s.input} type="text" preset="input" suffix={<>из 8</>} />
        </div>

        <div className={s.longInputWrapper}>
          <SmartTextField
            label="Предполагаемый вес данного груза"
            placeholder="0"
            preset="input"
            suffix="кг"
          />

          <Text className={s.subinput} style="p6">
            Вес указывается в килограммах. Пожалуйста учитывайте точный вес товара с упаковкой
          </Text>
        </div>

        <div className={s.inputs}>
          <div className={s.inputShortWrapper}>
            <SmartTextField
              label="Размеры упаковки для данного груза"
              type="text"
              preset="input"
              helpText="Длина в сантиметрах"
              placeholder="0"
            />
          </div>

          <div className={s.inputShortWrapper}>
            <SmartTextField
              type="text"
              preset="input"
              helpText="Ширина в сантиметрах"
              placeholder="0"
            />
          </div>

          <div className={s.inputShortWrapper}>
            <SmartTextField
              type="text"
              preset="input"
              helpText="Высота в сантиметрах"
              placeholder="0"
            />
          </div>
        </div>

        <Button className={`uix-x-button-thirdly uix-x-button-margin-top-medium ${s.btn}`}>
          Создать отправление
        </Button>

        <Text className={s.subinput}>
          Создавая это отправление, вы подтверждаете, что указанные вес и габариты соответствуют
          действительности, в противном случае перевозчики могут применить штрафные санкции.
        </Text>
      </Box>
    </OrdersCustomerOrderCreateLayout>
  </CommonBrandLayout>
);
