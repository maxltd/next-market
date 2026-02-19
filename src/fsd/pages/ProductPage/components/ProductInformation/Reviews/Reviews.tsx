import { FC, useState } from 'react';
import { reviewsCardArray } from '@/fsd/__mocks__/reviewsCardArray';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { ArrowTopIcon } from '@/fsd/pages/BrandPages/BrandAuthorizedUser/icons/ArrowTopIcon';
import { ReviewsCard } from '@/fsd/pages/BrandPages/components/ReviewsCard/ReviewsCard';

import s from './Reviews.module.scss';

export const Reviews: FC = () => {
  const [isAccordionReviewsVisible, setIsAccordionReviewsVisible] = useState(false);

  return (
    <div>
      <Title
        className={s.header__product}
        type="h4"
        onClick={() => setIsAccordionReviewsVisible(!isAccordionReviewsVisible)}
      >
        Отзывы
        <ArrowTopIcon className={isAccordionReviewsVisible ? '' : s.arrowIcon} />
      </Title>

      {isAccordionReviewsVisible &&
        reviewsCardArray.map(({ username, textReviews, id }) => (
          <ReviewsCard username={username} textReviews={textReviews} key={id} />
      ))}
    </div>
  );
};
