import { FC } from 'react';

import { SuccessIcon } from '@/fsd/pages/welcome/buyer/SuccessPage/SuccessIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './SucessPage.module.scss';

export const SucessPage: FC = () => (
  <WelcomeLayout>
    <section className={s.section}>
      <div className={s.iicon}>
        <SuccessIcon className={s.icon} />
      </div>

      <div className={s.wrapper}>
        <Title type="h3" className={s.header}>
          Спасибо, ваш аккаунт проверяется!
        </Title>

        <div className={s.content_wrapper}>
          <Text className={s.thetext} style="p3">
            Спасибо за интерес к THE MONO! Чтобы обеспечить безопасные и комфортные условия каждому
            пользователю платформы – мы вручную проводим проверку всех поставщиков и покупателей.
          </Text>

          <Text style="p3" className={s.thetext}>
            Как только мы закончим, ваша учетная запись будет одобрена, вам придет уведомление на
            почту и вы сразу получите доступ к бэк-офису.
          </Text>

          <Button preset="thirdlyLink" href="/lk/brand">
            Перейти в личный кабинет
          </Button>
        </div>
      </div>
    </section>
  </WelcomeLayout>
);
