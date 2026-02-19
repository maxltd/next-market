import Link from 'next/link';
import { FC } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Textarea } from '@/fsd/shared/ui/Textarea';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { ReturnBackButton } from '../../components';
import { Invites, RightColumn, Steps } from '../components';

import s from './InviteRetailers2.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Пригласите розничных продавцов', isActive: true },
  { name: 'Приглашения', href: '/lk/brand/referrals' }
];

export const InviteRetailers2: FC = () => (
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
        <Invites activeItem={1} />

        <Steps step={2} />

        <Box classNameBoxContent={s.boxContent}>
          <Textarea placeholder="Напишите сообщение" className={s.textarea} />

          <Button
            href="/lk/brand/referrals/step-3"
            element={Link}
            className="uix-x-button-thirdly uix-x-button-size-m"
          >
            Отправить
          </Button>
        </Box>
      </div>

      <RightColumn />
    </div>
  </CommonBrandLayout>
);
