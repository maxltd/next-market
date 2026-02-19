import { useMediaQuery } from '@mantine/hooks';
import clsx from 'clsx';
import Link from 'next/link';
import { FC } from 'react';

import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { SelectCustom, SelectCustomOption } from '@/fsd/shared/ui';
import { CrownIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/CrownIcon';
import { Button } from '@/uix/components/buttons';

import s from './ButtonShowcase.module.scss';

interface IProps {
  className?: string;
}

export const ButtonShowcase: FC<IProps> = ({ className }) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { isAuthorized } = useCurrentAccount();
  const { data: showcasesData } = useGetShowcasesQuery(null, { skip: !isAuthorized });

  const showcases = showcasesData ? showcasesData.data : [];

  if (showcases.length <= 1) {
    return (
      <Button
        preset={isMobile ? '' : 'secondary'}
        element="a"
        href={showcases.length ? `/lk/brand/showcases/${showcases[0].id}/preview` : '#'}
        className={clsx(s.button, className)}
        target="_blank"
        disabled={!showcases.length}
      >
        {isMobile && <CrownIcon />}
        Посмотреть свою витрину
      </Button>
    );
  }

  return (
    <SelectCustom
      className={clsx(className)}
      targetElement={{
        title: 'Посмотреть свою витрину',
        leftIcon: isMobile ? <CrownIcon /> : null
      }}
    >
      {showcases.map((item) => (
        <SelectCustomOption className={s.option} key={item.id} value={item.id}>
          <Link
            className={s.optionLink}
            target="_blank"
            href={`/lk/brand/showcases/${item.id}/preview`}
          >
            {item.shop_name}
          </Link>
        </SelectCustomOption>
      ))}
    </SelectCustom>
  );
};
