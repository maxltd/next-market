import { FC } from 'react';

import { CalendarFiledIcon } from '@/fsd/shared/assets/icons/CalendarFiledIcon';
import { SelectorIcon } from '@/fsd/shared/assets/icons/SelectorIcon';
import { Button } from '@/uix/components/buttons';

import s from './DropDownPlate.module.scss';

export const DropDownPlate: FC = () => (
  <div className={s.dropDown_plate}>
    <div className={s.input_wrapper}>
      <label>
        <input className={s.input_plate} placeholder="Равно" type="text" />

        <CalendarFiledIcon />
      </label>

      <label>
        <input className={s.input_plate} placeholder="дд.мм.гггг." type="text" />

        <SelectorIcon />
      </label>
    </div>

    <Button className="uix-x-button-thirdly">Применить</Button>
  </div>
);
