import Link from 'next/link';
import { FC } from 'react';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { ReturnBackButton } from '../../components';
import { Invites, RightColumn, Steps } from '../components';

import s from './InviteRetailers3.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Пригласите розничных продавцов', isActive: true, href: '/lk/brand/referrals/invite-system' },
  { name: 'Приглашения', href: '/lk/brand/referrals' }
];

export const InviteRetailers3: FC = () => (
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

        <Steps step={3} />

        <Box classNameBoxContent={s.boxContent} className={s.box}>
          <CheckIcon className={s.checkicon} />

          <Title className={s.title}>Все сделано!</Title>

          <Text className={s.text}>
            Вот тут какой-то текст который говорит что все очень прекрасно и замечательно
            и мы надеемся что в ближайшее время у вас будет много продаж ваших продуктов
          </Text>

          <Button
            element={Link}
            href="brand/invite-retailers-link-list"
            className={`uix-x-button-thirdly ${s.btn}`}
          >
            посмотреть компании
          </Button>
        </Box>
      </div>

      <RightColumn />
    </div>
  </CommonBrandLayout>
);
