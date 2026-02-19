import Image from 'next/image';
import { FC, useState } from 'react';

import { reviewsOptions } from '@/fsd/__mocks__/reviewsOptions';
import { LoaderIcon } from '@/fsd/shared/assets/icons/LoaderIcon';
import { Counter } from '@/fsd/shared/ui/Counter';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Button } from '@/uix/components/buttons';

import s from './ProductItem.module.scss';

export const ProductItem: FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleMouse = () => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className={s.imageItem} onMouseEnter={handleMouse}>
      <Image
        className={s.productImage}
        src="/assets/images/product-item-1.png"
        alt="order something image"
        width={64}
        height={64}
      />

      <div className={s.box}>
        {isLoading ? (
          <LoaderIcon className={s.loader} />
        ) : (
          <div className={s.boxWrapper}>
            <div className={s.boxContent}>
              <Image
                className={s.modalImage}
                src="/assets/images/crop.png"
                alt="order something image"
                width={95}
                height={95}
              />

              <div>
                <h4 className={s.boxTitle}>Тавролин торото</h4>

                <div className={s.prices}>
                  <p className={s.count}>1X</p>

                  <h6 className={s.price}>2,37 руб</h6>

                  <sup className={s.prevPrice}>2,37 руб</sup>
                </div>

                <p className={s.brownText}>Купите 12, получите скидку 8%</p>

                <p className={s.recomend}>Рекомендуемая розничная цена: 3,75 руб</p>
              </div>
            </div>

            <SelectUI
              defaultValue={reviewsOptions[0]}
              classNameLabel={s.selectLabel}
              classNameControl={s.select}
              options={reviewsOptions}
              textLabel="Выберите размер"
              placeholder="Выберите размер"
            />

            <div className={s.footer}>
              <Counter className={s.counter} />

              <Button preset="thirdly">Добавить в корзину</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
