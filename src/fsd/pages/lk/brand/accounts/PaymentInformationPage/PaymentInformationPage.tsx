import Link from 'next/link';
import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';

import { ReturnBackButton } from '../../components';
import { BankAccounts } from './BankAccounts/BankAccounts';
import { Calculations } from './Calculations/Calculations';
import { FollowingCalculations } from './FollowingCalculations/FollowingCalculations';
import { UpcomingBills } from './UpcomingBills/UpcomingBills';

import s from './PaymentInformationPage.module.scss';

export const PaymentInformationPage: FC = () => (
  <CommonBrandLayout classNameChildren={s.wrapper}>
    <ReturnBackButton linkText="Настройки" heading="Счета и расчеты" href="/lk/brand/settings" />

    <div className={s.links}>
      <Link className={`${s.link} ${s.active}`} href="/lk/brand/accounts">
        <Title type="h6">Информация о выплате</Title>
      </Link>

      <Link className={s.link} href="/lk/brand/accounts/future">
        <Title className={s.disabled} type="h6">
          Предстоящие счета
        </Title>
      </Link>

      <Link className={s.link} href="/lk/brand/accounts/next">
        <Title className={s.disabled} type="h6">
          Следующие расчеты
        </Title>
      </Link>

      <Link className={s.link} href="/lk/brand/accounts/all">
        <Title className={s.disabled} type="h6">
          Все счета
        </Title>
      </Link>
    </div>

    <BankAccounts />

    <UpcomingBills />

    <FollowingCalculations />

    <Calculations />
  </CommonBrandLayout>
);
