import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './AdvantagesCard.module.scss';

interface Iprops {
  title: string;
  description: string;
  number: number;
}

export const AdvantagesCard: FC<Iprops> = ({ title, description, number }) => (
  <div className={s.advantages__item}>
    <div className={s.header__wrapper}>
      <p className={s.number}>{number}</p>

      <Title className={s.header} type="h4">
        {title}
      </Title>
    </div>

    <p className={s.description}>{description}</p>
  </div>
);
