import { FC } from 'react';

import { IOption } from '@/fsd/shared/types/types';

import s from './RectangleOptionsList.module.scss';

interface IProps {
  items: IOption[];
  value: IOption['value'][];
  className?: string;
  onChange: (value: IOption['value'][]) => void;
}

export const RectangleOptionsList: FC<IProps> = ({ items, value, className, onChange }) => (
  <section className={`${s.outer} ${className || ''}`}>
    {items.map((option) => (
      <div
        className={`${s.option} ${value.includes(option.value) ? s.active : ''} `}
        key={option.value}
        onClick={() => onChange([option.value])}
      >
        <span>{option.label}</span>
      </div>
    ))}
  </section>
);
