import { FC } from 'react';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { ReturnBackButton } from '../../components';
import { AccountPageMobileCard } from '../FutureAccountsPage/ui/AccountPageMobileCard';

import s from './AllAccountsPage.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Информация о выплате', href: '/lk/brand/accounts' },
  { name: 'Предстоящие счета', href: '/lk/brand/accounts/future' },
  { name: 'Следующие расчеты', href: '/lk/brand/accounts/next' },
  { name: 'Все счета', isActive: true, href: '/lk/brand/accounts/all' }
];

export const AllAccountsPage: FC = () => (
  <CommonBrandLayout>
    <ReturnBackButton linkText="Настройки" heading="Счета и расчеты" href="/lk/brand/accounts" />

    <BrandRow items={items} />

    <Title type="h5" className={s.title}>
      Расчеты
    </Title>

    <Text className={s.text}>
      Это все расчеты, которые мы переведем или уже перевели на ваш банковский счет
    </Text>

    <Box className={s.box}>
      <div className={s.boxContent}>
        <p className={s.step}>0 руб</p>

        <Text className={s.time}>Было выплачено</Text>
      </div>
    </Box>

    <Box>
      <div className={s.boxHeading}>
        <Title type="h6">Расчеты</Title>

        <Button className="uix-x-button-secondary" disabled>
          экспорт
        </Button>
      </div>

      <table className={s.table}>
        <thead>
          <tr>
            <th>
              <Text>Номер заказа</Text>
            </th>

            <th>
              <Text>Компания</Text>
            </th>

            <th>
              <Text>Сумма</Text>
            </th>

            <th>
              <Text>Дата платежа</Text>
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
              <Text>Транс Инвест КО</Text>
            </td>
            <td>
              <Text>10 000</Text>
            </td>

            <td>
              <Text>12 сент. 2023</Text>
            </td>

            <td>
              <StatusBills status="inProgress" />
            </td>

            <td>
              <Button className="uix-x-button-secondary special">
                СКАЧАТЬ
                <CaretDownFilledIcon className={s.btnIcon} />
              </Button>
            </td>
          </tr>
          <tr>
            <td>
              <Text>XXXXXXXXX</Text>
            </td>
            <td>
              <Text>Транс Инвест КО</Text>
            </td>
            <td>
              <Text>10 000</Text>
            </td>

            <td>
              <Text>12 сент. 2023</Text>
            </td>

            <td>
              <StatusBills status="inProgress" />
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

      {false && (
        <div className={s.mobileCard}>
          <AccountPageMobileCard
            orderNumber="52715092175901"
            price={10000}
            scoreNumber="sfasfasffasf"
            status={EOrderStatus.PAYMENT_PROCESSED}
          />
        </div>
      )}
    </Box>
  </CommonBrandLayout>
);
