import Image from 'next/image';
import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './Column.module.scss';

export const Column: FC = () => (
  <div className={s.column}>
    <div className={s.item}>
      <Image src={'/assets/images/tempCategory.jpg'} alt="" width={342} height={280} />

      <Title type="h5Secondary" className={s.subtitle}>
        Название категории
      </Title>
    </div>

    <div className={s.item}>
      <Image src={'/assets/images/tempCategory.jpg'} alt="" width={342} height={280} />

      <Title type="h5Secondary" className={s.subtitle}>
        Название категории
      </Title>
    </div>

    <div className={s.item}>
      <Image src={'/assets/images/tempCategory.jpg'} alt="" width={342} height={280} />

      <Title type="h5Secondary" className={s.subtitle}>
        Название категории
      </Title>
    </div>

    <div className={s.item}>
      <Image src={'/assets/images/tempCategory.jpg'} alt="" width={342} height={280} />

      <Title type="h5Secondary" className={s.subtitle}>
        Название категории
      </Title>
    </div>
  </div>
);
