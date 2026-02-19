import clsx from 'clsx';
import Image from 'next/image';
import { FC, useState } from 'react';
import { Manipulation, Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';

import { IProductOwned, IProductPublic } from '@/fsd/entities/products/model/types';
import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';

import { Slide } from './Slide';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import s from './ProductSlider.module.scss';

interface IProps {
  className?: string;
  product: IProductOwned | IProductPublic;
}

export const ProductSlider: FC<IProps> = ({ className, product }) => {
  const isGalleryExist = Boolean(product.gallery?.length);

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  if (!isGalleryExist) {
    return (
      <Image
        className={s.skeletonImage}
        src="/assets/images/stub.png"
        width={200}
        height={200}
        alt="product image"
      />
    );
  }

  return (
    <div className={clsx(s.wrapper, className)}>
      <div className={s.thumbCarouselWrapper}>
        <Swiper
          onSwiper={setThumbsSwiper}
          modules={[Thumbs, Navigation, Manipulation]}
          watchSlidesProgress
          loop
          navigation={{
            prevEl: `.${s.arrowLeft}`,
            nextEl: `.${s.arrowRight}`
          }}
          breakpoints={{
            769: {
              slidesPerView: 5.6,
              spaceBetween: 12,
              direction: 'vertical'
            },
            320: {
              slidesPerView: 4,
              spaceBetween: 6,
              direction: 'horizontal'
            }
          }}
        >
          {product.gallery?.map((file) => (
            <SwiperSlide key={file.id}>
              <Slide path={file.path} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={clsx(s.arrow, s.arrowLeft)}>
          <ArrowDownIcon />
        </div>

        <div className={clsx(s.arrow, s.arrowRight)}>
          <ArrowDownIcon />
        </div>
      </div>

      <div className={s.mainCarouselWrapper}>
        <Swiper
          thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          modules={[Thumbs, Navigation]}
          watchSlidesProgress
          simulateTouch={false}
          breakpoints={{
            769: {
              direction: 'vertical'
            },
            320: {
              direction: 'horizontal'
            }
          }}
        >
          {product.gallery?.map((file) => (
            <SwiperSlide key={file.id}>
              <Slide path={file.path} withLightbox />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
