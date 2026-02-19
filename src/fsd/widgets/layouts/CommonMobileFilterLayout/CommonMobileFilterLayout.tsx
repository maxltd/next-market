import { FC, ReactNode } from 'react';

import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Button } from '@/uix/components/buttons';

import { InputSearch } from '../../Header/components/InputSearch';

import s from './CommonMobileFilterLayout.module.scss';

interface IProps {
  onClick?: () => void;
  onApplyClick?: () => void;
  onClearClick?: () => void;
  opened?: boolean;
  children?: ReactNode;
  noSearch?: boolean;
  noButtons?: boolean;
  title?: string;
}

export const CommonMobileFilterLayout: FC<IProps> = ({
                                                       opened,
                                                       onClick,
                                                       children,
                                                       onApplyClick,
                                                       onClearClick,
                                                       noSearch,
                                                       noButtons,
                                                       title
                                                     }) => {
  const onClickSelf = (e: { preventDefault: () => void; target: any; currentTarget: any; }) => {
    e.preventDefault();
    if (e.target === e.currentTarget && onClick) {
      onClick();
    }
  };

  return (
    <div className={!opened ? s.wrapper : s.wrapperActive} onClick={onClickSelf}>
      <div className={s.content}>
        <div className={s.top}>
          <div className={s.heading}>
            <h3>{title ? title : 'Фильтры и сортировка'}</h3>

            <CloseIcon onClick={onClick} className={s.icon} />
          </div>

          {
            !noSearch ?
              (<div className={s.inputWrapper}>
                <InputSearch placeholder="Поиск заказов" />
              </div>) :
              ''
          }

          <div>{children}</div>
        </div>

        {
          !noButtons ?
            (<div className={s.btns}>
              <Button preset="primarySolid" onClick={onClearClick}>
                Очистить
              </Button>

              <Button preset="thirdly" onClick={onApplyClick}>
                Применить
              </Button>
            </div>)
            : ''
        }
      </div>
    </div>
  );
};
