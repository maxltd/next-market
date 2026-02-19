import clsx from 'clsx';
import Image from 'next/image';
import { FC } from 'react';

import { DotsIcon } from '@/fsd/shared/assets/icons/DotsIcon';
import { Button } from '@/uix/components/buttons';

import s from './BuyerBrandCard.module.scss';

export interface IBuyerBrandCard {
  brandImageLink: string;
  brandTitle: string;
  brandShowcaseLink: string;
  id: number;
  className?: string;
}

export const BuyerBrandCard: FC<IBuyerBrandCard> = ({
  brandImageLink,
  brandTitle,
  brandShowcaseLink,
  className
}) => {
  return (
    <div className={clsx(s.wrapper, className)}>
      <DotsIcon className={s.icon} />

      <Image
        src={brandImageLink || '/assets/images/AuthorizedCardFirst/bg.jpg'}
        width={220}
        height={220}
        alt="image of brand"
      />

      <p>от {brandTitle}</p>

      <Button preset="secondaryLink" href={brandShowcaseLink}>
        Витрина бренда
      </Button>
    </div>
  );
};
