import { FC, ReactNode, useState } from 'react';
import s from './Dropdown.module.scss';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { ArrowTopIcon } from '@/fsd/pages/BrandPages/BrandAuthorizedUser/icons/ArrowTopIcon';
import { ChevronDownIcon } from '@/fsd/shared/assets/icons/ChevronDownIcon';

interface IProps {
  className?: string;
  label?: string | ReactNode;
  disabled?: boolean;
  children?: ReactNode;
  isActive?: boolean;
}

export const Dropdown: FC<IProps> = ({
                                       className,
                                       label,
                                       disabled,
                                       children,
                                       isActive = false
                                     }) => {
  const [active, setActive] = useState(isActive);
  return (
    <div className={`${s.dropdown} ${className ? className : ''} ${active ? s.active : ''}`}>
      <div className={s.iconsWrapper} onClick={() => !disabled ? setActive(!active) : ''}>
        {
          typeof label === 'string' ?
            <><Title type="h4" className={s.title}>
              {label}
            </Title></>
          : label
        }

        {
          active ?
            <ArrowTopIcon stroke={'#666'} />
            : <ChevronDownIcon stroke={'#666'} />
        }
      </div>

      {active ?
        <div>
          {children}
        </div>
        : ''
      }
    </div>
  );
};
