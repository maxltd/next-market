import Image from 'next/image';
import SwiperCore from 'swiper';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { RightArrowIcon } from '@/fsd/shared/assets/icons/RightArrowIcon';

import 'swiper/css';
import 'swiper/css/navigation';

import s from './Slider.module.scss';

const slides = [
  {
    id: 1,
    image: '/assets/images/landing/slide-1.png',
    alt: 'slider1'
  },
  {
    id: 2,
    image: '/assets/images/landing/slide-2.png',
    alt: 'slider2'
  },
  {
    id: 3,
    image: '/assets/images/landing/slide-3.png',
    alt: 'slider3'
  },
  {
    id: 4,
    image: '/assets/images/landing/slide-4.png',
    alt: 'slider4'
  },
  {
    id: 5,
    image: '/assets/images/landing/slide-5.png',
    alt: 'slider5'
  }
];

SwiperCore.use([Navigation]);

export const Slider = () => (
  <>
    <Swiper
      navigation={{
        nextEl: '#swiper-prev',
        prevEl: '#swiper-next'
      }}
    >
      {slides.map(({ id, image, alt }) => (
        <SwiperSlide className={s.swiperSlide} key={id}>
          <Image width={708} height={475} src={image} alt={alt} />
        </SwiperSlide>
      ))}
    </Swiper>

    <div id="swiper-prev" className={s.arrowRight}>
      <RightArrowIcon />
    </div>

    <div id="swiper-next" className={s.arrowLeft}>
      <RightArrowIcon />
    </div>
  </>
);
