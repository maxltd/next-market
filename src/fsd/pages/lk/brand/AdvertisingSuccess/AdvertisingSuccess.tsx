import { FC } from 'react';

import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { Steps } from '../InviteRetailers/components';
import { CompleteSteps, ReturnBackButton } from '../components';

import s from './AdvertisingSuccess.module.scss';

const items: IBrandRowItem[] = [
  {
    name: 'Создать кампанию',
    isActive: true,
    href: '/lk/brand/advertising/advertising-select-recipients'
  },
  { name: 'Прошлые кампании', href: '/lk/brand/advertising' }
];

export const AdvertisingSuccess: FC = () => (
  <CommonBrandLayout>
    <CompleteSteps withRow />

    <ReturnBackButton
      className={s.returnBackButton}
      href="/lk/brand"
      linkText="Панель приборов"
      heading="Рекламные кампании"
    />

    <BrandRow items={items} />

    <div className={s.columns}>
      <div className={s.column}>
        <div className={s.left}>
          <Title type="h5">Кампании</Title>

          <Text>
            Теперь вы можете отправлять электронные письма существующим и потенциальным клиентам
            через <br /> THE MONO. Сообщайте своим существующим клиентам, когда проводится рекламная
            акция, когда вы выпускаете новую коллекцию или другие актуальные обновления о вашем
            бренде. Свяжитесь с потенциальными клиентами и развейте любые их сомнения или вопросы.
            Вы также можете предложить им специальную скидку, чтобы поощрить за выбор вашего бренда.
          </Text>

          <Text className={s.underline}>
            Прочитайте статью нашего справочного центра для получения дополнительной информации
          </Text>
        </div>

        <div className={s.right}>
          <Steps
            step={3}
            textOne="Выбирайте получателей"
            textTwo="Личное сообщение"
            textThree="Успех"
          />

          <Box>
            <CheckIcon className={s.checkicon} />

            <Title className={s.boxTitle} type="h5">
              Все сделано!
            </Title>

            <Text className={s.boxText}>
              Электронные письма обрабатываются. Вы можете следить за своими кампаниями на экране
              “Прошлые кампании”, чтобы проверять наличие обновлений.
            </Text>

            <Button preset="thirdly" className="uix-x-button-size-m">
              ПОСМОТРЕТЬ КОМПАНИИ
            </Button>
          </Box>
        </div>
      </div>
    </div>
  </CommonBrandLayout>
);
