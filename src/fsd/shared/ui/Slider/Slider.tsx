import { FC, useState } from 'react';
import ReactSlider from 'react-slider';

import { Button } from '@/uix/components/buttons';

import { Input } from '../Input';
import { Icon } from './Icon';

import s from './Slider.module.scss';

export const Slider: FC = () => {
  const [toggleSlider, setToggleSlider] = useState(false);

  const handleToggle = () => {
    setToggleSlider((toggleSlider) => !toggleSlider);
  };

  return (
    <div className={s.slider}>
      <div className={s.title} onClick={handleToggle}>
        Цена
        <Icon className={toggleSlider ? s.iconActive : s.icon} />
      </div>

      <div className={!toggleSlider ? s.wrapper : s.wrapperActive}>
        <div className={s.row}>
          <Input type="number" className={s.input} placeholder="0" />

          <Input type="number" className={s.input} placeholder="0" />
        </div>

        <div className={s.content}>
          <ReactSlider
            defaultValue={[0, 100]}
            ariaLabel={['Leftmost thumb', 'Middle thumb', 'Rightmost thumb']}
            className="horizontal-slider"
            thumbClassName="example-thumb"
            trackClassName="example-track"
            ariaValuetext="1fas"
            renderThumb={(props, state) => <div {...props}>{state.valueNow}</div>}
          />
        </div>

        <div className={s.row}>
          <Button className="uix-x-button-thirdly">СБРОСИТЬ</Button>

          <Button className="uix-x-button-thirdly">ПРИМЕНИТЬ</Button>
        </div>
      </div>
    </div>
  );
};
