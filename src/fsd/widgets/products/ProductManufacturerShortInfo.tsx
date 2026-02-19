import Link from 'next/link';
import { FC } from 'react';

import { StarRatingRow } from '../../../uix/components/ratings/StarRatingRow';

type TProps = {
  manufacturerName: string;
  manufacturerHref: string;
  priceMin?: number | null;
  rating?: number;
};

export const ProductManufacturerShortInfo: FC<TProps> = ({
  priceMin,
  manufacturerName,
  manufacturerHref,
  rating
}) => {
  return (
    <div className="uix-product-manufacturer-short-info">
      <div className="uix-product-manufacturer-short-info__inner">
        <Link
          href={manufacturerHref}
          className="uix-product-manufacturer-short-info__manufacturer-link"
        >
          {manufacturerName}
        </Link>

        {priceMin !== undefined && priceMin !== null && (
          <>
            <strong className="uix-product-manufacturer-short-info__price-min-value">
              {priceMin} руб
            </strong>

            <span className="uix-product-manufacturer-short-info__price-min-label">минимум</span>
          </>
        )}
      </div>

      <StarRatingRow rating={rating} />
    </div>
  );
};
