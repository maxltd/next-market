import { FC } from 'react';

import { reviewsCardArray } from '@/fsd/__mocks__/reviewsCardArray';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import { StarBarIcon } from '../../BrandAuthorizedUser/icons/StarBarIcon';
import { ReviewsCard } from '../ReviewsCard/ReviewsCard';

import s from './Reviews.module.scss';

export const Reviews: FC = () => (
  <section className={s.reviewsSection}>
    <div>
      <Title type="h3">Отзывы</Title>

      <Title type="h5" className={s.brandName}>
        Название бренда
      </Title>

      <div className={s.ratingContainer}>
        <Title type="h6">4.9</Title>

        <StarBarIcon />

        <Text style="p5" className={s.textReviews}>
          7 Отзывов
        </Text>
      </div>
    </div>

    <Title type="h4" className={s.latestReviews}>
      Последние отзывы
    </Title>

    {reviewsCardArray.map(({ username, textReviews, id }) => (
      <ReviewsCard username={username} textReviews={textReviews} key={id} />
    ))}
  </section>
);
