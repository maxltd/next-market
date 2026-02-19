import { FC, ReactNode } from 'react';

import { StarFilledIcon } from '@/uix/icons/StarFilledIcon';
import { StarHalfFilledIcon } from '@/uix/icons/StarHalfFilledIcon';
import { StarOutlineIcon } from '@/uix/icons/StarOutlineIcon';

type TStarRatingRowProps = {
  rating?: number;
};

const maxRating = 5;

export const StarRatingRow: FC<TStarRatingRowProps> = (props) => {
  let rating = props.rating;

  if (rating === undefined || rating === null) {
    return null;
  }

  if (rating > maxRating) {
    rating = maxRating;
  }

  const ratingRounded = Math.floor(rating);
  const hasHalf = ratingRounded < rating;
  const nodes: ReactNode[] = [];

  for (let i = 1; i <= maxRating; ++i) {
    if (i <= ratingRounded) {
      nodes.push(<StarFilledIcon key={i} />);
    } else if (ratingRounded + 1 === i && hasHalf) {
      nodes.push(<StarHalfFilledIcon key={i} />);
    } else {
      nodes.push(<StarOutlineIcon key={i} />);
    }
  }

  return (
    <div className="uix-star-rating-row">
      {nodes}

      <div className="uix-star-rating-row__label">{rating}</div>
    </div>
  );
};
