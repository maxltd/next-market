import Image from 'next/image';
import Link from 'next/link';
import { FC, useState } from 'react';

import { ICartProduct, ICartShowcase } from '@/fsd/entities/orders/model/cart';
import { variantPropsToString } from '@/fsd/entities/products/helpers/variants';
import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import { HeartFilledIcon } from '@/fsd/shared/assets/icons/HeartFilledIcon';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { RecycleIcon } from '@/fsd/shared/assets/icons/RecycleIcon';
import { Counter } from '@/fsd/shared/ui/Counter';
import { RemovePlate } from '@/fsd/shared/ui/RemovePlate';
import { formatPriceSimple } from '@/uix/utils/formatters';

import s from './CardContent.module.scss';

interface IProps {
  showcase: ICartShowcase;
  product: ICartProduct;
  onFavoriteChange?: () => void;
  onDelete?: () => void;
  onQuantityChange: (quantity: number) => void;
}

export const CardContent: FC<IProps> = ({
  showcase,
  product,
  onFavoriteChange,
  onDelete,
  onQuantityChange
}) => {
  const propsAsString = variantPropsToString(product, ', ');
  const [removable, setRemovable] = useState(false);

  return (
    <div className={s.content}>
      <Image
        className={s.img}
        width={40}
        height={40}
        src={product.main_photo_file?.path || '/assets/images/stub.png'}
        alt=""
      />

      <div>
        <Link href={`/brands/${showcase.id}/products/${product.product_id}`} className={s.view}>
          <span>{product.title}</span>

          <ArrowRightIcon />
        </Link>

        {propsAsString && <div className={s.props}>{propsAsString}</div>}
      </div>

      <div className={s.text}>
        <Counter minValue={1} value={product.quantity} onChange={onQuantityChange} />

        <div className={s.prices}>
          <div className={s.wrapperPrice}>
            {/* <p className={isDiscountPriceExist ? s.previousPrice : ''}>3,19 руб</p>

            {isDiscountPriceExist && <p>{brandDiscountPrice} руб</p>} */}

            <p>{formatPriceSimple((product.unit_price ?? 0) * product.quantity)} руб</p>
          </div>

          <div className={s.svg}>
            {product.is_in_favorites ? (
              <HeartFilledIcon onClick={onFavoriteChange} />
            ) : (
              <HeartOutlineIcon onClick={onFavoriteChange} />
            )}

            <RecycleIcon onClick={() => setRemovable(true)} />
          </div>
        </div>
      </div>

      <RemovePlate
        name={product.title || ''}
        opened={removable}
        onAgree={() => (onDelete ? onDelete() : setRemovable(false))}
        onDisagree={() => setRemovable(false)}
      />
    </div>
  );
};
