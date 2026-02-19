import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { StepsForAccountPrepare } from '@/fsd/widgets/brand/StepsForAccountPrepare';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps } from '../components/CompleteSteps';

import s from './DashboardPage.module.scss';

export const DashboardPage: FC = () => (
  <CommonBrandLayout>
    <div className={s.container}>
      <Title className={s.heading}>Панель приборов</Title>

      <div className={s.wrapper}>
        <CompleteSteps />

        <StepsForAccountPrepare layout="big" className={s.testimonialsGrid} />

        <div className={s.end}>
          <Text className={s.subtext}>
            Если вам нужна дополнительная помощь, посетите наш справочный центр, где вы можете
            прочитать больше статей
          </Text>

          <Button preset="secondary" target="_blank" element="a" href="http://t.me/help_mono">
            ПЕРЕЙТИ В ЦЕНТР ПОДДЕРЖКИ
          </Button>
        </div>
      </div>
    </div>
  </CommonBrandLayout>
);
