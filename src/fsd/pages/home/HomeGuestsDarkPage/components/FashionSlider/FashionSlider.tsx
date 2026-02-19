import Image from 'next/image';
import Link from 'next/link';
import { FC, useEffect, useMemo, useRef, useState } from 'react';
import Slider from 'react-slick';

import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';

import s from './FashionSlider.module.scss';

export const FashionSlider: FC = () => {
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
    <div className={s.container}>
      <h3 className={s.title}>Наш блог</h3>

      <Slider ref={sliderRef} className={s.slider} {...settings}>
        <div className={s.item}>
          <Link href={'#'}>
            <Image
              alt="news-image"
              src={`/assets/images/blog-tmp-image-1.png`}
              width={342}
              height={235}
            />
          </Link>

          <Link className={s.titleText} href={'#'}>
            <span>Продажи</span>
          </Link>

          <Link className={s.subtitle} href={'#'}>
            <h6>
              Секреты успешного сотрудничества: Как поставщики и розничные продавцы могут выиграть
              от взаимодействия на платформе
            </h6>
          </Link>
        </div>

        <div className={s.item}>
          <Link href={'#'}>
            <Image
              alt="news-image"
              src={`/assets/images/blog-tmp-image-2.png`}
              width={342}
              height={235}
            />
          </Link>

          <Link className={s.titleText} href={'#'}>
            <span>Тренды</span>
          </Link>

          <Link className={s.subtitle} href={'#'}>
            <h6>Тренды зимы 2023-2024: Что предлагают успешные локальные бренды</h6>
          </Link>
        </div>

        <div className={s.item}>
          <Link href={'#'}>
            <Image
              alt="news-image"
              src={`/assets/images/blog-tmp-image-3.png`}
              width={342}
              height={235}
            />
          </Link>

          <Link className={s.titleText} href={'#'}>
            <span>Технологии</span>
          </Link>

          <Link className={s.subtitle} href={'#'}>
            <h6>
              Технологии на службе малого бизнеса: Как цифровые платформы меняют розничную торговлю
            </h6>
          </Link>
        </div>

        <div className={s.item}>
          <Link href={'#'}>
            <Image
              alt="news-image"
              src={`/assets/images/blog-tmp-image-4.png`}
              width={342}
              height={235}
            />
          </Link>

          <Link className={s.titleText} href={'#'}>
            <span>Сравнение</span>
          </Link>

          <Link className={s.subtitle} href={'#'}>
            <h6>Локальные vs. зарубежные бренды: в чем преимущества местных марок?</h6>
          </Link>
        </div>
      </Slider>
    </div>
  );
};
