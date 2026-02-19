import { ChangeEvent, FC } from 'react';

import s from './Switch.module.scss';

interface Iprops {
  checked: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onClick?: () => void;
}

export const Switch: FC<Iprops> = ({ checked, onChange, onClick }) => (
  <label className={s.switch}>
    <input
      type="checkbox"
      className={s.input}
      onClick={onClick}
      checked={checked}
      onChange={onChange}
    />

    <span className={s.slider} />
  </label>
);
