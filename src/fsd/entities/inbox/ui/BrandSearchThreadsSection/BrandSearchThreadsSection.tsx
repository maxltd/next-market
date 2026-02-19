import { ChangeEvent, FC, useState } from 'react';

import { Button } from '@/uix/components/buttons';

import s from './BrandSearchThreadsSection.module.scss';

interface IProps {
  onStartNewThreadClick?: () => void;
}

export const BrandSearchThreadsSection: FC<IProps> = ({ onStartNewThreadClick }) => {
  const [inputValue, setInputValue] = useState<string>('');

  return (
    <div className={s.dmheading}>
      <div>
        <input
          type="text"
          className={s.dminput}
          placeholder="Поиск сообщений"
          value={inputValue}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
        />
      </div>

      <Button preset="primarySolid" onClick={onStartNewThreadClick}>
        написать
      </Button>
    </div>
  );
};
