import { FC } from 'react';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { ReturnBackButton } from '../../components';
import { AccountPageMobileCard } from './ui/AccountPageMobileCard';

import s from './FutureAccountsPage.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Информация о выплате', href: '/lk/brand/accounts' },
  { name: 'Предстоящие счета', isActive: true, href: '/lk/brand/accounts/future' },
  { name: 'Следующие расчеты', href: '/lk/brand/accounts/next' },
  { name: 'Все счета', href: '/lk/brand/accounts/all' }
];

export const FutureAccountsPage: FC = () => (
  <CommonBrandLayout>
    <ReturnBackButton linkText="Настройки" heading="Счета и расчеты" href="/lk/brand/accounts" />

    <BrandRow items={items} />

    <Title type="h5" className={s.title}>
      Предстоящие счета
    </Title>

    <Text className={s.text}>
      Это ваши предстоящие счета. Каждый счет-фактура показывает свой текущий статус.
    </Text>

    <Box>
      <div className={s.boxHeading}>
        <Title type="h6">Предстоящие счета</Title>

        <Button className="uix-x-button-secondary" disabled>
          экспорт
        </Button>
      </div>

      <div className={s.tb}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>
                <Text>Номер заказа</Text>
              </th>

              <th>
                <Text>Номер счета</Text>
              </th>

              <th>
                <Text>Сумма</Text>
              </th>

              <th>
                <Text>Статус</Text>
              </th>

              <th></th>
            </tr>
          </thead>

          <tbody>
            {/* <tr>
              <td>
                <Text>XXXXXXXXX</Text>
              </td>
              <td>
                <Text>3602911010004</Text>
              </td>
              <td>
                <Text>10 000</Text>
              </td>
              <td>
                <StatusBills status="awaitPayment" />
              </td>

              <td>
                <Button className="uix-x-button-secondary special">
                  СКАЧАТЬ
                  <CaretDownFilledIcon className={s.btnIcon} />
                </Button>
              </td>
            </tr> */}
          </tbody>
        </table>
      </div>

      {false && (
        <div className={s.mobileCard}>
          <AccountPageMobileCard
            orderNumber="52715092175901"
            price={10000}
            scoreNumber="sfasfasffasf"
            status={EOrderStatus.AWAITING_PAYMENT}
          />
        </div>
      )}
    </Box>
  </CommonBrandLayout>
);
