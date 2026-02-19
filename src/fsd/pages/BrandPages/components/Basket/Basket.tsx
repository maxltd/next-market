import { FC, useState } from 'react';

import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { BasketIcon } from '@/fsd/shared/assets/icons/BasketIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { SaveItemIcon } from '@/fsd/shared/assets/icons/SaveItemIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { QuestionIcon } from '../../BrandAuthorizedUser/icons/QuestionIcon';

import s from './Basket.module.scss';

interface IProps {
  className?: string;
  showcase: IShowcasePublic | null;
}

export const Basket: FC<IProps> = ({ className, showcase }) => {
  const [isShow, setIsShow] = useState(true);

  return (
    <section className={`${s.section} ${className || ''}`}>
      <div className={`${s.content} ${!isShow ? s.hidden : ''}`}>
        <div className={s.title}>
          <Title type="h5">Название бренда</Title>

          <Button onClick={() => setIsShow(false)} preset="icon" className={s.closeIcon}>
            <CloseIcon />
          </Button>
        </div>

        <div className={s.items}>
          <div className={s.item}>
            <div className={s.box}>
              <Text className={s.text}>Минимальная сумма</Text>

              <QuestionIcon />
            </div>

            <div className={s.price}>
              <Text style="p5" className={s.text}>
                0 руб / руб
              </Text>

              <SaveItemIcon className={s.icon} />
            </div>
          </div>

          <div className={s.item}>
            <div className={s.box}>
              <Text className={s.text}>Бесплатная доставка</Text>
            </div>

            <div className={s.price}>
              <Text style="p5" className={s.text}>
                0 руб / 55 000
              </Text>

              <SaveItemIcon className={s.icon} />
            </div>
          </div>
        </div>

        <div className={s.basketContent}>
          <Text style="p5">
            В вашей корзине пока нет <br />

            {`товаров от ${showcase?.shop_name}.`}
          </Text>

          <Text style="p4Bold">Начните делать покупки сейчас</Text>
        </div>

        <div className={s.finalSection}>
          <Text style="p5">Промежуточный итог</Text>

          <Button preset="thirdlyLink" href="/lk/buyer/cart">
            ПОСМОТРЕТЬ КОРЗИНУ
          </Button>
        </div>
      </div>

      <Button
        className={`${s.basketIcon} ${isShow ? s.hidden : ''}`}
        onClick={() => setIsShow(true)}
      >
        <BasketIcon />
      </Button>
    </section>
  );
};
