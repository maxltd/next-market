import Link from 'next/link';
import { FC } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { Steps } from '../InviteRetailers/components';
import { CompleteSteps, ReturnBackButton } from '../components';

import s from './AdvertisingSelectRecipients.module.scss';

const items: IBrandRowItem[] = [
  {
    name: 'Создать кампанию',
    isActive: true,
    href: '/lk/brand/advertising/select-recipients'
  },
  { name: 'Прошлые кампании', href: '/lk/brand/advertising' }
];

export const AdvertisingSelectRecipients: FC = () => (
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
            step={1}
            textOne="Выбирайте получателей"
            textTwo="Личное сообщение"
            textThree="Успех"
          />

          <Box className={s.box}>
            <Title type="h5">Кому бы вы хотели отправить сообщение?</Title>

            <Text className={s.textMessages}>
              Вы можете выбрать несколько групп получателей для отправки вашего сообщения.
            </Text>

            <div className={s.flex}>
              <div className={`${s.flexItem} ${s.unactive}`}>
                <Title className={s.title} type="h5">
                  Клиенты (0)
                </Title>

                <Text style="p6">
                  Розничные продавцы, входящие в список ваших одобренных клиентов
                </Text>
              </div>

              <div className={`${s.flexItem} ${s.unactive}`}>
                <Title className={s.title} type="h5">
                  Подписчики (0)
                </Title>

                <Text style="p6">
                  Розничные продавцы, которые следят за вашей витриной, но которых еще нет в вашем
                  списке клиентов
                </Text>
              </div>

              <div className={`${s.flexItem} ${s.unactive}`}>
                <Title className={s.title} type="h5">
                  Добавили в корзину (0)
                </Title>

                <Text style="p6">
                  Розничные продавцы, которые добавили ваши товары в свою корзину за последние 30
                  дней, но не купили
                </Text>
              </div>

              <div className={`${s.flexItem} ${s.unactive}`}>
                <Title className={s.title} type="h5">
                  Посетители магазина (0)
                </Title>

                <Text style="p6">
                  Розничные продавцы, которые посещали ваш магазин в течение последних 30 дней, но
                  не покупали
                </Text>
              </div>
            </div>

            <div className={s.btn}>
              <Button
                element={Link}
                href="/lk/brand/advertising/advertising-messages"
                preset="thirdly"
                className="uix-x-button-size-m"
                disabled
              >
                продолжить
              </Button>
            </div>
          </Box>
        </div>
      </div>
    </div>
  </CommonBrandLayout>
);
