import Image from 'next/image';
import { FC, useRef } from 'react';
import Slider from 'react-slick';

import { useGetReviewsQuery } from '@/fsd/request/reviews/reviewsApi';
import { RightArrowIcon } from '@/fsd/shared/assets/icons/RightArrowIcon';
import { BASE_URL } from '@/fsd/shared/configs/domains';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import s from './Comments.module.scss';

interface IProps {
  className?: string;
  header?: string;
}

const settings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: false,
  autoplaySpeed: 3000,
  pauseOnHover: false
};

export const Comments: FC<IProps> = ({ header, className }) => {
  const sliderRef = useRef<Slider>(null);
  const { data: reviewsList } = useGetReviewsQuery();

  const handleScrollNext = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

  const reviewsData = reviewsList?.list || [];

  return (
    <section className={`${s.body} ${className}`}>
      {header && (
        <Title className={s.header} type="h3">
          {header}
        </Title>
      )}

      <Slider ref={sliderRef} className={s.slider} {...settings}>
        {reviewsData.map(({ id, personName, personPhotoUrl, personPosition, reviewText }) => (
          <article key={id} className={s.comment}>
            <Image
              className={s.avatar}
              src={`${BASE_URL}/${personPhotoUrl}`}
              width={110}
              height={110}
              alt="person_photo"
            />

            <Title className={s.name}>{personName}</Title>

            <Title type="h6" className={s.company}>
              {personPosition}
            </Title>

            <div className={s.messageContainer}>
              <Text style="p1Regular" className={s.message}>
                {reviewText}
              </Text>
            </div>

            <blockquote className={s.quote}>”</blockquote>
          </article>
        ))}
      </Slider>

      <RightArrowIcon className={s.arrow} onClick={handleScrollNext} />
    </section>
  );
};
