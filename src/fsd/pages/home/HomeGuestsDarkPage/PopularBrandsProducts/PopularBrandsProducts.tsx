import { FC, useEffect, useMemo, useRef, useState } from 'react';
import Slider from 'react-slick';

import { useGetPopularShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { BrandCard } from '@/fsd/widgets/ProductCards/BrandCard';

import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';

import s from './PopularBrandsProducts.module.scss';

interface IProps {
  blured?: boolean;
}

export const PopularBrandsProducts: FC<IProps> = ({ blured }) => {
  const { data: popularShowcasesData } = useGetPopularShowcasesQuery();

  const popularShowcases = popularShowcasesData ? popularShowcasesData.data : [];

  const sliderRef = useRef<Slider>(null);

  const [windowWidth, setWindowWidth] = useState<number>(0);

  const settings = useMemo(
    () => ({
      dots: false,
      arrows: false,
      infinite: true,
      speed: 500,
      slidesToShow: windowWidth < 1160 ? 3 : 4,
      slidesToScroll: 1,
      autoplay: false,
      autoplaySpeed: 3000,
      pauseOnHover: false
    }),
    [windowWidth]
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowWidth(window.innerWidth);

      const handleResize = () => {
        setWindowWidth(window.innerWidth);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }
  }, []);

  return (
    <>
      <section className={s.section}>
        <div className={s.sectionContainer}>
          <Title type="h3" className={s.sectionHeading}>
            Популярные бренды
          </Title>
        </div>
      </section>

      <div className={s.cardContainer}>
        <Slider ref={sliderRef} className={s.slider} {...settings}>
          {popularShowcases.map((showcase) => (
            <div className={s.cardWrapper} key={showcase.id}>
              <BrandCard
                title={showcase.shop_name}
                rating="4.9"
                image={showcase.logo_file?.path}
                href={`/brands/${showcase.id}`}
                minOrderSum={showcase.min_order_sum}
                productsCount={showcase.published_products_count}
                isBlured={blured}
              />
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
};
