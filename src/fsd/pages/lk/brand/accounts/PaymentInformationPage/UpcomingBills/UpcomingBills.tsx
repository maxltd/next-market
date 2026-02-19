import { FC } from 'react';

import { StatusDepProd } from '@/fsd/shared/ui/Status';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { MobileTable } from '../ui/MobileTable';

import s from './UpcomingBills.module.scss';

const hasData = false;

export const UpcomingBills: FC = () => (
  <section className={s.section}>
    <div className={s.header}>
      <Title type="h5">Предстоящие счета-фактуры</Title>

      <p className={s.text}>
        Это ваши предстоящие счета. Каждый счет-фактура показывает свой текущий статус.
      </p>
    </div>

    <div className={s.table}>
      <div className={s.header__table}>
        <Title type="h6">Предстоящие счета</Title>

        <Button className="uix-x-button-secondary" disabled>
          экспорт
        </Button>
      </div>

      <div className={s.table__content}>
        {hasData ? (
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
                  <StatusDepProd status="inProgress1" />
                </td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p className={s.description}>
            Здесь вы можете найти все ваши заказы, которые еще не были оплачены. Каждую неделю мы
            объединяем все ваши счета и оплачиваем их вместе одним платежом.
            <br />

            <br />

            <br />
          </p>
        )}
      </div>

      {hasData && (
        <>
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
      )}
    </div>
  </section>
);
