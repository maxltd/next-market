import { FC, useState } from 'react';

import { OrdersOrderEdit } from '@/fsd/__mocks__/OrdersOrderEdit';
import { OrdersOrderEditReason } from '@/fsd/__mocks__/OrdersOrderEditReason';
import { Product } from '@/fsd/entities/products/ui/Product';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { BrandOrdersEditModal } from '@/fsd/shared/ui/Modal/BrandOrdersEditModal/BrandOrdersEditModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps, ReturnBackButton } from '../components';

import s from './BrandOrdersEdit.module.scss';

export const BrandOrdersEdit: FC = () => {
  const [active, setActive] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleClick = () => {
    setActive((active) => !active);
  };

  const handleSelectChange = (selectedOption: any) => {
    setSelectedOption(selectedOption);
  };

  const isPositive = selectedOption !== null;

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <ReturnBackButton
        linkText="ORC234414"
        href="/lk/brand/orders/customer-order-create-4"
        heading="Изменить заказ"
      />

      <div className={s.box}>
        <Title className={s.boxHeading} type="h6">
          Товары
        </Title>

        <div className={s.boxContent}>
          <div className={s.row}>
            <Product />

            <div className={s.item}>
              {!!isPositive && (
                <SelectUI
                  classNameControl={s.selectTwo}
                  classNameOption={s.option}
                  classNameMenu={s.menu}
                  classNameisSelectedOption={s.isSelectedOption}
                  options={OrdersOrderEditReason}
                  placeholder="Выберите причину"
                />
              )}

              <SelectUI
                onChange={handleSelectChange}
                classNameControl={s.select}
                classNameOption={s.option}
                classNameMenu={s.menu}
                classNameisSelectedOption={s.isSelectedOption}
                options={OrdersOrderEdit}
                placeholder="кол-во"
              />

              <Text className={s.price}>x 2,37 руб</Text>
            </div>
          </div>

          <div className={s.secondRow}>
            <div>
              <div className={s.text}>
                <Text>Промежуточный итог:</Text>

                <Text>2,37 руб</Text>
              </div>

              <div className={s.btns}>
                <Button preset="primarySolid" className="uix-x-button-size-m">
                  ОТМЕНА
                </Button>

                <Button preset="thirdly" className="uix-x-button-size-m" onClick={handleClick}>
                  ОБНОВИТЬ
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BrandOrdersEditModal opened={active} onClose={handleClick} />
    </CommonBrandLayout>
  );
};
