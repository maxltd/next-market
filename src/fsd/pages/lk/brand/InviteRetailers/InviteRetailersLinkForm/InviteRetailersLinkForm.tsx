import { FC, MouseEvent } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Input } from '@/fsd/shared/ui/Input';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { ReturnBackButton } from '../../components';
import { Invites, RightColumn } from '../components';

import { useGetReferralLinkQuery } from '@/fsd/entities/referrals/store';
import s from './InviteRetailersLinkForm.module.scss';

const items: IBrandRowItem[] = [
  {
    name: 'Пригласите розничных продавцов',
    isActive: true,
    href: '/lk/brand/referrals/invite-system'
  },
  { name: 'Приглашения', href: '/lk/brand/referrals' }
];

export const InviteRetailersLinkForm: FC = () => {
  const { data: linkData } = useGetReferralLinkQuery();

  const copy = async (e: MouseEvent) => {
    e.preventDefault();
    if (linkData) {
      await navigator.clipboard.writeText(linkData.data.url);
    }
  }

  return (
    <CommonBrandLayout>
      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand"
        linkText="Панель приборов"
        heading="Пригласите своих розничных продавцов на THE MONO"
      />

      <BrandRow items={items} />

      <div className={s.columns}>
        <div className={s.left}>
          <Invites activeItem={2} noTitle />

          <Box classNameHeading={s.header} heading="Реферальная ссылка" className={s.box}>
            <Text>
              Каждый продавец, которого вы приглашаете, получает ваучер на 50 руб , и вы тоже.
            </Text>

            <div className={s.formFlex}>
              <div className={s.inputWrapper}>
                <Input className={s.input} value={linkData ? linkData.data.url : ''} disabled />
              </div>

              <Button className="uix-x-button-thirdly" onClick={copy}>
                КОПИРОВАТЬ
              </Button>
            </div>
          </Box>
        </div>

        <RightColumn />
      </div>
    </CommonBrandLayout>
  );
};
