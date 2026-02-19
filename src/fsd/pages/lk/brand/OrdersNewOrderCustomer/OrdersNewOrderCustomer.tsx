import { FC, useState } from 'react';

import { SearchIcon } from '@/fsd/shared/assets/icons/SearchIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { CheckboxRadioNew } from '@/fsd/shared/ui/CheckboxRadioNew';
import { Input } from '@/fsd/shared/ui/Input';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../components';
import { Widget } from '../components/Widget/Widget';

import s from './OrdersNewOrderCustomer.module.scss';

const OrdersNewOrderCustomer: FC = () => {
  const [checkboxes, setCheckboxes] = useState({
    findByEmail: false,
    findByDMS: false
  });

  return (
    <CommonBrandLayout>
      <section className={s.section}>
        <ReturnBackButton
          className={s.returnBackButton}
          linkText=" Заказы"
          heading="Создать новый заказ"
        />

        <Widget />

        <div className={s.client}>
          <div className={s.header__client}>
            <Title type="h5">Клиент</Title>

            <Checkbox className={s.checkbox__content} label="Поиск по существующим партнерам" />
          </div>

          <div className={s.client__content}>
            <div className={s.search_company}>
              <Input placeholder="Поиск по названию компании" className={s.input} />

              <Button preset="thirdly" className={`${s.btnSearch}`}>
                <span>ПОИСК</span>

                <SearchIcon />
              </Button>
            </div>

            <CheckboxRadioNew
              checked={checkboxes.findByEmail}
              onClick={() =>
                setCheckboxes({
                  findByEmail: !checkboxes.findByEmail,
                  findByDMS: false
                })
              }
              text="Поиск по адресу электронной почты"
            />

            <CheckboxRadioNew
              className={s.checkboxRadio}
              checked={checkboxes.findByDMS}
              onClick={() =>
                setCheckboxes({
                  findByEmail: false,
                  findByDMS: !checkboxes.findByDMS
                })
              }
              text="Поиск по номеру НДС"
            />
          </div>
        </div>

        <div className={s.table_disable}>
          <Title className={s.header} type="h5">
            Продукты
          </Title>
        </div>

        <div className={s.table_disable}>
          <Title className={s.header} type="h5">
            Детали клиента
          </Title>
        </div>
      </section>

      <Button className="uix-x-button-primary uix-x-button-cancel">Отмена</Button>
    </CommonBrandLayout>
  );
};

export default OrdersNewOrderCustomer;
