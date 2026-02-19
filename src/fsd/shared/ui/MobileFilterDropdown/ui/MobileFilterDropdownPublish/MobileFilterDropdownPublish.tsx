import { FC, useState } from 'react';

import { Button } from '@/uix/components/buttons';
import { CheckIcon } from '@/uix/icons';

import { MobileFilterDropdown } from '../MobileFilterDropdown/MobileFilterDropdown';

import s from './MobileFilterDropdownPublish.module.scss';

export const MobileFilterDropdownPublish: FC = () => {
  const [isButtonActive, setIsButtonActive] = useState({
    apply: false,
    cancel: false
  });

  return (
    <MobileFilterDropdown filterName="Опубликовано">
      <div className={s.row}>
        <Button
          preset="secondarySm"
          onClick={() =>
            setIsButtonActive({
              apply: true,
              cancel: false
            })
          }
        >
          {!!isButtonActive.apply && <CheckIcon className={s.icon} />}
          да
        </Button>

        <Button
          preset="secondarySm"
          onClick={() =>
            setIsButtonActive({
              apply: false,
              cancel: true
            })
          }
        >
          {!!isButtonActive.cancel && <CheckIcon className={s.icon} />}
          нет
        </Button>
      </div>
    </MobileFilterDropdown>
  );
};
