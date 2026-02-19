import { FC, useState } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';
import { ArrowUpIcon } from '@/fsd/shared/assets/icons/ArrowUpIcon';

import s from './FaqItem.module.scss';

interface IProps {
  question: string;
  answer: string;
}

export const FaqItem: FC<IProps> = ({ question, answer }) => {
  const [opened, setOpened] = useState<boolean>(false);

  return (
    <div className={s.faqItem}>
      <div className={s.faqItem_wrapper} onClick={() => setOpened(!opened)}>
        <Title type="h5" className={s.faqItemQuestion}>
          {question}
        </Title>

        {opened ? (
          <ArrowUpIcon className={s.svg} onClick={() => setOpened(!opened)} />
        ) : (
          <ArrowDownIcon className={s.svg} onClick={() => setOpened(!opened)} />
        )}
      </div>

      <Text className={`${s.answer} ${opened ? s.active : ''} `}>{answer}</Text>
    </div>
  );
};
