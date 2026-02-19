import Link from 'next/link';
import { FC, createElement } from 'react';

import { ArchiveFilledIcon } from '@/uix/icons/ArchiveFilledIcon';
import { HeartOutlineIcon } from '@/uix/icons/HeartOutlineIcon';
import { isNotEmptyValue } from '@/uix/utils/values';

interface IProps {
  className?: string;
  image?: string | null;
  name?: string | null;
  price?: string | number | null;
  manufacturerPrice?: string | number | null;
  inBoxCount?: string | number | null;
  href?: string | null;
  onFavoriteClick?: () => void;
}

export const ProductCardWholesale: FC<IProps> = (props) => {
  const onFavoriteClick = props.onFavoriteClick;
  const image = props.image;
  const name = props.name;
  const price = props.price;
  const manufacturerPrice = props.manufacturerPrice;
  const inBoxCount = props.inBoxCount;
  const href = props.href;

  return (
    <article
      className={
        'uix-product-card-wholesale' +
        (props.className ? ' ' + props.className : '') +
        (image ? ' uix--with-image' : '')
      }
    >
      {createElement(
        href ? Link : 'div',
        // @ts-expect-error
        { className: 'uix-product-card-wholesale__media', href },
        <>
          {!!onFavoriteClick && (
            <div
              className="uix-product-card-wholesale__favorite"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onFavoriteClick();
              }}
            >
              <HeartOutlineIcon />
            </div>
          )}

          <div className="uix-product-card-wholesale__image">
            {!!image && (
              <picture>
                <img src={image} alt="" />
              </picture>
            )}
          </div>
        </>
      )}

      {!!name &&
        createElement(
          href ? Link : 'h6',
          // @ts-expect-error
          { className: 'uix-product-card-wholesale__name', href },
          name
        )}

      {isNotEmptyValue(price) && (
        <div className="uix-product-card-wholesale__price">{price} руб</div>
      )}

      {isNotEmptyValue(inBoxCount) && (
        <div className="uix-product-card-wholesale__in-box-count">
          <ArchiveFilledIcon />

          <span>Кол-во в коробке {inBoxCount}</span>
        </div>
      )}

      {isNotEmptyValue(manufacturerPrice) && (
        <>
          <div className="uix-product-card-wholesale__manufacturer-price-label">
            Рекомендуемая производителем розничная цена:
          </div>

          <div className="uix-product-card-wholesale__manufacturer-price">
            {manufacturerPrice} руб
          </div>
        </>
      )}
    </article>
  );
};
