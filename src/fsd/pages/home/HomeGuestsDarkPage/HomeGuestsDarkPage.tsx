import Image from 'next/image';
import Link from 'next/link';
import { FC, useState } from 'react';

import { AnyRiskIcon } from '@/fsd/shared/assets/icons/AnyRiskIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { FastAccessIcon } from '@/fsd/shared/assets/icons/FastAccessIcon';
import { PlusIcon } from '@/fsd/shared/assets/icons/PlusIcon';
import { QualityControl } from '@/fsd/shared/assets/icons/QualityControl';
import { SearchingIcon } from '@/fsd/shared/assets/icons/SearchingIcon';
import { TracedDelivery } from '@/fsd/shared/assets/icons/TracedDelivery';
import { TracedGoal } from '@/fsd/shared/assets/icons/TracedGoal';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';

import { PopularProductsWidget } from '../../../widgets/products';
import { FAQ } from '../HomeGuestsPage/FAQ/FAQ';
import { MissionStatement } from '../HomeGuestsPage/MissionStatement/MissionStatement';
import { PopularBrandsProducts } from './PopularBrandsProducts/PopularBrandsProducts';
import { FashionSlider } from './components';

import s from './HomeGuestsDarkPage.module.scss';

export const HomeGuestsDarkPage: FC = () => {
  const [showAllTheBenefits, setShowAllTheBenefits] = useState<boolean>(false);

  return (
    <>
      <div className={s.officialLaunch}>
        <p>
          <span>Официальный запуск 1 февраля.</span> Регистрация брендов открыта
        </p>
      </div>

      <CommonGuestLayout>
        <section className={s.blackContainer}>
          <div className={s.headerSection}>
            <div className={s.headerWrapper}>
              <div className={s.header}>
                <p>Добро пожаловать в THE MONO</p>

                <h2 className={s.heading}>
                  Находите и закупайте бренды из России, Грузии и СНГ в одном месте
                </h2>
              </div>

              <div className={s.iconsContainer}>
                <div>
                  <TracedGoal />

                  <p className={s.underImageText}>Рост оборота и маржи</p>
                </div>

                <div className={s.border} />

                <div>
                  <TracedDelivery />

                  <p className={s.underImageText}>Поставки точно в срок</p>
                </div>

                <div className={s.border} />

                <div>
                  <QualityControl />

                  <p className={s.underImageText}>Контроль качества</p>
                </div>
              </div>
            </div>

            <div className={s.images}>
              <Link className={s.cardImage} href="/fashion/zhenskaya-odezhda">
                <picture>
                  <img
                    className={s.imageBig}
                    src="/assets/images/initialPage2/Womens_clothing.png"
                    alt="fashion-woman"
                  />
                </picture>

                <span>Женская одежда</span>
              </Link>

              <div className={s.imagesWrapper}>
                <Link className={s.cardImage} href="/fashion/zhenskie-aksessuary">
                  <picture>
                    <img
                      className={s.image}
                      src="/assets/images/initialPage2/accessories.png"
                      alt="fashion-man"
                    />
                  </picture>

                  <span>Аксессуары</span>
                </Link>

                <Link className={s.cardImage} href="/fashion/zhenskaya-obuv">
                  <picture>
                    <img
                      className={s.image}
                      src="/assets/images/initialPage2/shoes.png"
                      alt="fashion-girl"
                    />
                  </picture>

                  <span>Обувь</span>
                </Link>
              </div>
            </div>
          </div>

          <div className={!showAllTheBenefits ? s.subTitle : s.subTitleDis}>
            <div>
              <h2 className={s.mainSubtitle}>
                На THE MONO только проверенные поставщики, с гарантией высокого качества
              </h2>

              <Button
                onClick={() => setShowAllTheBenefits(true)}
                className="uix-x-button-secondary"
              >
                <PlusIcon />
                показать все преимущества
              </Button>
            </div>
          </div>

          <div className={!showAllTheBenefits ? s.flexTwo : s.flexTwoActive}>
            <div className={s.imageMainWrapper}>
              <picture>
                <img
                  className={s.imageMain}
                  src={`/assets/images/initialPage2/image6.png`}
                  alt="fashion-woman"
                />
              </picture>
            </div>

            <div className={s.column}>
              <h2 className={s.mainSubtitle}>
                На THE MONO только проверенные поставщики, с гарантией высокого качества
              </h2>

              <div className={s.columnItem}>
                <div>
                  <SearchingIcon />

                  <p>Легкий и удобный поиск поставщиков</p>
                </div>

                <p className={s.subtext}>
                  Работайте через THE MONO с вашими поставщиками и находите новых
                </p>
              </div>

              <div className={s.columnItem}>
                <div>
                  <FastAccessIcon />

                  <p>Быстрый доступ к трендовым сезонным вещам</p>
                </div>

                <p className={s.subtext}>
                  Закупайте сезонные новинки раньше всех и получаете больше продаж
                </p>
              </div>

              <div className={s.columnItem}>
                <div>
                  <AnyRiskIcon />

                  <p>Никаких рисков</p>
                </div>

                <p className={s.subtext}>
                  THE MONO проверяет всех поставщиков перед регистрацией и берет на себя контроль за
                  сроками и логистикой
                </p>
              </div>

              <Button
                onClick={() => setShowAllTheBenefits(false)}
                className="uix-x-button-secondary"
              >
                <CloseIcon />
                Скрыть преимущества
              </Button>
            </div>
          </div>
        </section>

        <PopularBrandsProducts />

        <MissionStatement />

        <div className={s.rowContent}>
          <p className={s.rowTitle}>Популярные категории в этом сезоне</p>

          <div className={s.row}>
            <div className={s.popularCard}>
              <Link className={s.imageRowOuter} href="/fashion/zhenskaya-odezhda/bryuki">
                <Image
                  className={s.imageRow}
                  src="/assets/images/initialPage2/Womens_pants.png"
                  alt="fashion-row-image"
                  width={448}
                  height={448}
                />
              </Link>

              <span className={s.titleRow}>Женские брюки</span>

              <Link href="/fashion/zhenskaya-odezhda/bryuki" className={s.link}>
                Смотреть товары
              </Link>
            </div>

            <div className={s.popularCard}>
              <Link
                className={s.imageRowOuter}
                href="/fashion/zhenskaya-odezhda/pidzhaki-i-kostyumy/zhakety"
              >
                <Image
                  className={s.imageRow}
                  src="/assets/images/initialPage2/Jackets.png"
                  alt="fashion-row-image"
                  width={448}
                  height={448}
                />
              </Link>

              <span className={s.titleRow}>Жакеты</span>

              <Link
                href="/fashion/zhenskaya-odezhda/pidzhaki-i-kostyumy/zhakety"
                className={s.link}
              >
                Смотреть товары
              </Link>
            </div>

            <div className={s.popularCard}>
              <Link
                className={s.imageRowOuter}
                href="/fashion/zhenskaya-odezhda/dzhempery-svitery-i-kardigany"
              >
                <Image
                  className={s.imageRow}
                  src="/assets/images/initialPage2/Sweaters_and_jumpers.png"
                  alt="fashion-row-image"
                  width={448}
                  height={448}
                />
              </Link>

              <span className={s.titleRow}>Свитера и джемперы</span>

              <Link
                href="/fashion/zhenskaya-odezhda/dzhempery-svitery-i-kardigany"
                className={s.link}
              >
                Смотреть товары
              </Link>
            </div>
          </div>
        </div>

        <section className={s.models}>
          <div className={s.model}>
            <Image
              className={s.imageModel1}
              src={`/assets/images/initialPage2/unique_brand.png`}
              alt="fashion-model"
              width={696}
              height={300}
            />

            <div className={s.contextWrapper}>
              <h3 className={s.modelTitle}>
                Уникальный бренд из Грузии, основанный дизайнером Александром Ахалкацишвили
              </h3>

              <p className={s.modelText}>
                Используя деконструктивный минимализм, который уже давно стал философией бренда,
                Александр пытается представить современную женщину, которая во многом соответствует
                тенденциям XXI века и не боится вызовов. Первоначальной искрой вдохновения стала
                одежда. Веганская кожа стала стандартом для марки. Минимализм начала 2000-х годов
                оказывает большое влияние на коллекцию. В результате получилась линейка
                разнообразных вещей, которые можно носить.
              </p>
            </div>

            <div className={s.buttons}>
              <Button preset="thirdlyLink" href="/brands/7">
                СМОТРЕТЬ ТОВАРЫ ЭТОГО БРЕНДА
              </Button>
            </div>
          </div>

          <div className={s.model2}>
            <Image
              className={s.imageModel2}
              src="/assets/images/initialPage2/unique_brand2.png"
              alt="fashion-model"
              width={696}
              height={640}
            />
          </div>
        </section>

        <PopularProductsWidget />

        <div className={s.faq}>
          <FAQ />
        </div>

        <div className={s.slider}>
          <FashionSlider />
        </div>
      </CommonGuestLayout>
    </>
  );
};
