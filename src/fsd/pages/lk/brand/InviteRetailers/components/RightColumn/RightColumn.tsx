import Image from 'next/image';
import { FC } from 'react';

import { DiscountIcon } from '@/fsd/shared/assets/icons/DiscountIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './RightColumn.module.scss';

export const RightColumn: FC = () => (
  <div className={s.right}>
    <div className={s.discount}>
      <div>
        <DiscountIcon className={s.discountIcon} />
      </div>

      <div>
        <Title type="h6">Что это даст вам?</Title>

        <Text>
          · Вы платите комиссию в размере 0% * за все будущие заказы от приглашенных вами розничных
          продавцов (6% для розничных продавцов, которые уже входят в сеть THE MONO).
        </Text>

        <Text>
          · В зависимости от количества принятых приглашений розничных продавцов, ваш рейтинг и
          видимость на платформе значительно улучшатся.
        </Text>

        <Text>· THE MONO оплачивает вашу доставку и предлагает условия оплаты вашим клиентам·</Text>

        <Text>· THE MONO управляет вопросами заказов розничных продавцов. </Text>

        <Text>
          * Полные условия <span>здесь</span>
        </Text>
      </div>
    </div>

    <div className={s.sale}>
      <Title className={s.header}>
        Пригласите своих продавцов в THE MONO и предложите им скидку 10%
      </Title>

      <Title className={s.title} type="h5">
        Ваши розничные продавцы получают такие преимущества, как:
      </Title>

      <Text className={s.text}>
        Cкидка 10% на все их заказы в течение первых 30 дней (за счет сша)
      </Text>

      <Text className={s.text}>
        Бесплатная доставка на сумму свыше 250 евро - оплачивается нами
      </Text>

      <Text className={s.text}>Покупайте сейчас, оплачивайте через 60 дней</Text>

      <p className={s.last}>Дополнительная информация</p>

      <Title type="h1" className={s.salePrice}>
        10%
      </Title>

      <Image
        className={s.img}
        src="/assets/images/image-2.png"
        alt="finger-image"
        width={221}
        height={164}
      />
    </div>
  </div>
);
