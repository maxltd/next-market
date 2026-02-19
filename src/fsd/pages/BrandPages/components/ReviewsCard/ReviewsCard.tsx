import { FC, useState } from 'react';

import { Rating } from '@/fsd/shared/ui/Rating';
import { Text } from '@/fsd/shared/ui/Typography/Text';

import { ProductItem } from './ProductItem';

import s from './ReviewsCard.module.scss';

interface IProps {
  username: string;
  textReviews: string;
}

export const ReviewsCard: FC<IProps> = ({ username, textReviews }) => {
  const [isAllItemsVisible, setIsAllItemsVisible] = useState(false);

  return (
    <div className={s.reviewItem}>
      <Text style="p5" className={s.reviewDate}>
        25-05-2023
      </Text>

      <Text style="p1">{username}</Text>

      <Rating className={s.rating} withoutNumbers readOnly />

      <Text className={s.text}>{textReviews}</Text>

      <Text className={s.orderedProducts}>ЗАКАЗАННЫЕ ТОВАРЫ:</Text>

      <div className={s.productList}>
        <ProductItem />

        <ProductItem />

        <ProductItem />

        <ProductItem />

        {!isAllItemsVisible ? (
          <div
            className={s.viewMoreButton}
            onClick={() => setIsAllItemsVisible(!isAllItemsVisible)}
          >
            <p>+ 6</p>

            <p>ЕЩЁ</p>
          </div>
        ) : (
          <>
            <ProductItem />

            <ProductItem />

            <ProductItem />

            <ProductItem />

            <ProductItem />

            <ProductItem />
          </>
        )}
      </div>
    </div>
  );
};
