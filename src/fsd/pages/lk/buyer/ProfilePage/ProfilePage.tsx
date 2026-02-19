import { FC } from 'react';

import { useGetAccountInfoQuery } from '@/fsd/entities/buyers/store/buyer-profile-owned.api';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';

import { AccountFormWidget } from './ui/AccountFormWidget';
import { CompanyFormWidget } from './ui/CompanyFormWidget';
import { PasswordFormWidget } from './ui/PasswordFormWidget';

import s from './ProfilePage.module.scss';

export const ProfilePage: FC = () => {
  const { data: accountData } = useGetAccountInfoQuery();

  const profile = accountData ? accountData.data : null;

  return (
    <CommonBuyerLayout>
      <Title className={s.title} type="h3">
        Информация об учетной записи
      </Title>

      <CompanyFormWidget profile={profile} />

      <AccountFormWidget profile={profile} />

      <PasswordFormWidget />
    </CommonBuyerLayout>
  );
};
