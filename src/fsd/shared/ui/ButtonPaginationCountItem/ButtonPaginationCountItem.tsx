import { FC, useState } from 'react';

import { Button } from '@/uix/components/buttons';

import s from './ButtonPaginationCountItem.module.scss';

interface IButtonPaginationCountItem {
  buttonCurrentState: number;
  onButtonClick?: () => void;
  on10Click?: () => void;
  on100Click?: () => void;
  on250Click?: () => void;
}

export const ButtonPaginationCountItem: FC<IButtonPaginationCountItem> = ({
  buttonCurrentState = 0,
  onButtonClick,
  on10Click,
  on100Click,
  on250Click
}) => {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className={s.wrapper}>
      {buttonCurrentState === 0 && (
        <Button
          preset="secondary"
          onClick={() => {
            setShowOptions(!showOptions);
            onButtonClick;
          }}
        >
          10 на странице
        </Button>
      )}

      {buttonCurrentState === 1 && (
        <Button
          preset="secondary"
          onClick={() => {
            setShowOptions(!showOptions);
            onButtonClick;
          }}
        >
          100 на странице
        </Button>
      )}

      {buttonCurrentState === 2 && (
        <Button
          preset="secondary"
          onClick={() => {
            setShowOptions(!showOptions);
            onButtonClick;
          }}
        >
          250 на странице
        </Button>
      )}

      {showOptions && (
        <div className={s.options}>
          <div onClick={on10Click}>10 на странице</div>

          <div onClick={on100Click}>100 на странице</div>

          <div onClick={on250Click}>250 на странице</div>
        </div>
      )}
    </div>
  );
};
