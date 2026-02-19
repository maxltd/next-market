import { FC } from 'react';

import { StatusDepProd } from '@/fsd/shared/ui/Status';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { MobileTable } from '../ui/MobileTable';

import s from './FollowingCalculations.module.scss';

const hasData = false;

export const FollowingCalculations: FC = () => (
  <section className={s.section}>
    <div className={s.header}>
      <Title type="h5">Следующие расчеты</Title>

      <p className={s.text}>
        Это все счета, которые в настоящее время планируется включить в следующий расчет.
      </p>
    </div>

    <div className={s.step}>
      <h3>0 руб</h3>

      <p>
        Здесь будет дата следующей выплаты
        {/* Выплата будет произведена: <time>8 августа 2023 года</time> */}
      </p>
    </div>

    <div className={s.table}>
      <div className={s.header__table}>
        <h6>Следующие расчеты</h6>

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
                  <th>Номер заказа</th>

                  <th>Номер счета</th>

                  <th>Сумма</th>

                  <th>Статус</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>XXXXXXXXX</td>

                  <td>3602911010004</td>

                  <td>10 000</td>

                  <td>
                    <StatusDepProd status="inProgress1" className={s.status} />
                  </td>
                </tr>
              </tbody>
            </table>

            <MobileTable
              currentStatus={'inProgress1'}
              orderPrice={10000}
              checkNumber="0,432423523"
              orderNumber="XXXXXXXX"
            />

            <MobileTable
              currentStatus={'inProgress1'}
              orderPrice={10000}
              checkNumber="0,432423523"
              orderNumber="XXXXXXXX"
            />
          </>
        ) : (
          <p className={s.description}>
            В настоящее время нет запланированных счетов для включения в следующий расчет
          </p>
        )}
      </div>
    </div>
  </section>
);
