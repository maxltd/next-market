import { FC } from 'react';

import { StatusDepProd } from '@/fsd/shared/ui/Status';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { MobileTable } from '../ui/MobileTable';

import s from './Calculations.module.scss';

const hasData = false;

export const Calculations: FC = () => (
  <section className={s.section}>
    <div className={s.header}>
      <Title type="h5">Расчеты</Title>

      <p className={s.text}>
        Это все расчеты, которые мы переведем или уже перевели на ваш банковский счет
      </p>
    </div>

    <div className={s.step}>
      <Title type="h3">0 руб</Title>

      <p>Было выплачено</p>
    </div>

    <div className={s.table}>
      <div className={s.header__table}>
        <h6>Расчеты</h6>

        <Button className="uix-x-button-secondary" disabled>
          экспорт
        </Button>
      </div>

      <div className={s.table__content}>
        {hasData ? (
          <>
            <table className={s.myTable}>
              <thead>
                <tr>
                  <th>Номер выплаты</th>

                  <th>Компания</th>

                  <th>Сумма</th>

                  <th>Дата платежа</th>

                  <th>Статус</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>XXXXXXXXX</td>

                  <td>Транс Инвест КО</td>

                  <td>10 000</td>

                  <td>12 сент. 2023</td>

                  <td>
                    <StatusDepProd status="notPublished1" className={s.status} />
                  </td>
                </tr>
              </tbody>
            </table>

            <MobileTable
              state="secondary"
              compnayName="Транс Инвест КО"
              currentStatus={'inProgress1'}
              paymentDate="12 сент. 2023"
              secondaryPrice={10000}
              orderNumber="XXXXXXXX"
            />
          </>
        ) : (
          <p className={s.description}>
            После того, как вы получите заказы, мы будем объединять их раз в неделю при расчете и
            переводить на ваш банковский счет.
            <br />

            <br />

            <br />
          </p>
        )}
      </div>
    </div>
  </section>
);
