import Image from 'next/image';
import { FC } from 'react';
import SwiperCore from 'swiper';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { RightArrowIcon } from '@/fsd/shared/assets/icons/RightArrowIcon';
import { imageLoader } from '@/fsd/shared/helpers/images';
import { TFile } from '@/uix/types/files';

import 'swiper/css';
import 'swiper/css/navigation';

import s from './TheSlider.module.scss';

SwiperCore.use([Navigation]);
interface IProps {
  files: TFile[];
}

export const SliderBrand: FC<IProps> = ({ files }) => {
  return (
    <div className={s.wrapper}>
      <Swiper
        navigation={{
          prevEl: '#swiper-next',
          nextEl: '#swiper-prev'
        }}
        slidesPerView={3}
        slidesPerGroup={1}
      >
        {files.map((f) => (
          <SwiperSlide className={s.swiperSlide} key={f.id}>
            <Image
              className={s.image}
              width={480}
              height={580}
              src={f.path || ''}
              loader={imageLoader}
              alt="slider-image"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div id="swiper-prev" className={s.arrowRight}>
        <RightArrowIcon />
      </div>

      <div id="swiper-next" className={s.arrowLeft}>
        <RightArrowIcon />
      </div>
    </div>
  );
};
