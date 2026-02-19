import clsx from 'clsx';
import { FC } from 'react';

import { QuestionIcon } from '@/fsd/shared/assets/icons/QuestionIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';

import s from './ContactUsPlate.module.scss';

interface IProps {
  className?: string;
}

export const ContactUsPlate: FC<IProps> = ({ className }) => (
  <div className={clsx(s.wrapper, className)}>
    <QuestionIcon width={36} height={36} />

    <Text>
      {'Любые вопросы? '}

      <a href="http://t.me/help_mono" target="_blank">
        Связаться с нами
      </a>
    </Text>
  </div>
);
