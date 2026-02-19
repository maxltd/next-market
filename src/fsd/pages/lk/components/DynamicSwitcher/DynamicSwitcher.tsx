import { FC, ReactNode, useState } from 'react';

import s from './DynamicSwitcher.module.scss';

interface IProps {
  children: ReactNode | [ReactNode, ReactNode];
  title?: string;
  second_title?: string;
  className?: string;
}

export const DynamicSwitcher: FC<IProps> = ({ children, title, second_title, className }) => {
  const [active, setActive] = useState(0);

  const handleButtonClick = (index: number) => {
    setActive(index);
  };

  const firstChild = Array.isArray(children) ? children[0] : children;
  const secondChild = Array.isArray(children) ? children[1] : null;

  return (
    <>
      <div className={s.form}>
        <button
          className={`${active === 0 ? s.btnActive : s.btnDisable} ${className}`}
          onClick={() => handleButtonClick(0)}
        >
          {title}
        </button>

        <button
          className={`${active === 1 ? s.btnActive : s.btnDisable} ${className}`}
          onClick={() => handleButtonClick(1)}
        >
          {second_title}
        </button>
      </div>

      {active === 0 ? firstChild : secondChild}
    </>
  );
};
