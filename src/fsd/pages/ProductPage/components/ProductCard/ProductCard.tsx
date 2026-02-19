import { FC, useState } from 'react';

import { StarBarIcon } from '@/fsd/pages/BrandPages/BrandAuthorizedUser/icons/StarBarIcon';
import { CheckMark } from '@/fsd/shared/assets/icons/CheckMark';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { PopUpCard } from '../PopUpCard/PopUpCard';

import s from './ProductCard.module.scss';

export const ProductCard: FC = () => {
  const [opened, setOpened] = useState<boolean>(false);

  return (
    <section className={s.section}>
      <PopUpCard opened={opened} cart={null} />

      <div className={s.wrapperBrand}>
        <p className={s.active}>Название бренда</p>

        <p>X, руб минимум</p>
      </div>

      <div className={s.rating}>
        <StarBarIcon />

        <p>4.9</p>
      </div>

      <div>
        <Title className={s.header} type="h4">
          Название товара
        </Title>

        <p className={s.priceProduct}>??? руб</p>

        <p className={s.discount}>10% скидка при заказе на сумму - X, руб</p>

        <p className={s.retailPrice}>Рекомендуемая производителем розничная цена - X, руб</p>

        <p className={s.coef}>Коэф. маржинальности - X</p>

        <div className={s.wrapperToOrder}>
          <CheckMark />

          <p>Доступен к заказу</p>
        </div>

        <p className={s.delivery}>примерный срок доставки: 4-7 дней</p>
      </div>

      <div className={s.btnForm}>
        <div className={s.btnWrapper}>
          <SelectUI
            placeholder="1шт."
            classNameControl={s.control}
            classNameisSelectedOption={s.classNameisSelectedOption}
            options={[
              { label: '4шт.', value: '4' },
              { label: '8шт.', value: '8' },
              { label: '16шт.', value: '16' },
              { label: '20шт.', value: '20' },
              { label: '24шт.', value: '24' }
            ]}
          />

          <Button
            onClick={() => setOpened(!opened)}
            className={`uix-x-button-thirdly ${s.btnBasket}`}
          >
            <p>Добавить в корзину</p>

            <p>X, руб</p>
          </Button>
        </div>

        <div className={s.btnWrapper}>
          <div className={s.btnFavorites__wrapper}>
            <Button className="uix-x-button-thirdly">ДОБАВИТЬ В ИЗБРАННОЕ</Button>

            <HeartOutlineIcon className={s.iconsHeart} />
          </div>

          <Button className="uix-x-button-primary-solid">СВЯЗАТЬСЯ</Button>
        </div>
      </div>
    </section>
  );
};
