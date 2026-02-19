import { FC, useState } from 'react';

import { OrdersCustomerOrder, OrdersCustomerOrderDates } from '@/fsd/__mocks__/OrdersCustomerOrder';
import { Product } from '@/fsd/entities/products/ui/Product';
import { BoxSeamIcon } from '@/fsd/shared/assets/icons/BoxSeamIcon';
import { CarretDownFilledIcon } from '@/fsd/shared/assets/icons/CarretDownFilledIcon';
import { ChevronDownIcon } from '@/fsd/shared/assets/icons/ChevronDownIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { Box } from '@/fsd/shared/ui/Box';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Input } from '@/fsd/shared/ui/Input';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { OrderItem, OrdersCustomerOrderCreateLayout } from '../components';

import s from './OrdersCustomerOrderCreate3.module.scss';

export const OrdersCustomerOrderCreate3: FC = () => {
  const [isChecbkoxActive, setIsChecbkoxActive] = useState(false);

  return (
    <CommonBrandLayout>
      <OrdersCustomerOrderCreateLayout>
        <OrderItem />

        <Box className={s.box}>
          <div className={s.boxHeading}>
            <Title type="h6">Доставка ORC234414</Title>

            <Title type="h6" className={s.delivery}>
              Ожидает отправки
            </Title>

            <ChevronDownIcon className={s.delivery} />

            <Button className="uix-x-button-secondary uix-x-button-size-m">
              <>
                <p>Распечатать</p>

                <CarretDownFilledIcon />
              </>
            </Button>
          </div>

          <div className={s.itemFlex}>
            <Product />

            <Text className={s.itemCount}>1 x </Text>
          </div>

          <Text>1. Распечатайте упаковочный лист и добавьте к своему отправлению</Text>

          <Button className="uix-x-button-secondary uix-x-button-margin-top-small">
            Скачать упаковочный лист
          </Button>

          <Text className={s.text2}>2. Выберите способ отправки</Text>

          <div className={s.radioFlex}>
            <div className={s.radioFlexHeading}>
              <div className={s.radioBtn} />

              <BoxSeamIcon className={s.boxIcon} />

              <Text> Самостоятельная отправка</Text>
            </div>

            <div className={s.radioContent}>
              <Text style="p6" className={s.greyText}>
                Используйте свое собственное решение для доставки этого груза.
              </Text>

              <Text className={s.underline} style="p6">
                Узнать больше
              </Text>
            </div>

            <Text style="p6" className={s.subhead}>
              Пожалуйста, предоставьте код отслеживания перевозчика. Мы автоматически создадим
              ссылку для отслеживания и предоставим ее продавцу.{' '}

              <span>
                Если не предоставлен (действительный) код отслеживания, выплата этого отправления
                будет отложена.
              </span>
            </Text>

            <div className={s.dataFlex}>
              <SelectUI
                classNameControl={s.select}
                classNameOption={s.option}
                classNameMenu={s.menu}
                textLabel="Перевозчик"
                classNameLabel={s.selectLabel}
                classNameisSelectedOption={s.isSelectedOption}
                options={OrdersCustomerOrder}
                placeholder="Выберите перевозчика"
              />

              <div className={s.inputWrapper}>
                <Input placeholder="eg. 3S1234567890" label="Идентификационный номер" />
              </div>
            </div>

            <Checkbox
              size="sm"
              className={s.checkbox}
              label="У меня нет информации об отслеживании"
              checked={isChecbkoxActive}
              onChange={() => setIsChecbkoxActive(!isChecbkoxActive)}
            />

            <SelectUI
              classNameControl={s.selectTwo}
              classNameOption={s.option}
              classNameMenu={s.menu}
              textLabel="Срок поставки"
              classNameLabel={s.selectLabel}
              classNameisSelectedOption={s.isSelectedOption}
              options={OrdersCustomerOrderDates}
              placeholder=" "
            />

            <Text style="p6" className={s.greyText}>
              Сколько времени потребуется розничному продавцу, чтобы получить свою посылку?
            </Text>

            <div className={s.wrapperBtn}>
              <Button preset="thirdlyLink" href="/lk/brand/orders/customer-order-create-4">
                ОТПРАВИТЬ ПОСЫЛКУ
              </Button>

              <Button className="uix-x-button-secondary">ОТМЕНА</Button>
            </div>
          </div>

          <Button className="uix-x-button-secondary uix-x-button-cancel special">
            Отменить отправку
          </Button>
        </Box>
      </OrdersCustomerOrderCreateLayout>
    </CommonBrandLayout>
  );
};
