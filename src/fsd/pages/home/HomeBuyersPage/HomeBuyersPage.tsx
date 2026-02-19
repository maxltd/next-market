import Link from 'next/link';
import { FC } from 'react';

import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { AdvantagesRow } from '@/fsd/widgets/AdvantagesRow';
import { BrandCard } from '@/fsd/widgets/ProductCards/BrandCard';
import { BrandCardMobile } from '@/fsd/widgets/ProductCards/BrandCardMobile';
import { CardUnautorized1Favorite } from '@/fsd/widgets/ProductCards/CardUnautorized1Favorite';
import { CardUnautorized2Big } from '@/fsd/widgets/ProductCards/CardUnautorized2Big';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';

import { Column } from '../../User/components/Column/Column';
import { EndlessBackground } from '../../User/components/EndlessBackground/EndlessBackground';
import { DoubleArrowIcon } from './DoubleArrowIcon';

import s from './HomeBuyersPage.module.scss';

export const HomeBuyersPage: FC = () => {
  const { accountBuyer } = useCurrentAccount();

  return (
    <CommonGuestLayout>
      <div className={s.container}>
        <Title className={s.title} type="h3">
          Привет, {accountBuyer?.name && ','} рады тебя видеть
        </Title>

        <AdvantagesRow />

        <Title type="h3" className={s.mainTitle}>
          Категории, которые мы для вас подобрали
        </Title>

        <Column />

        <Title type="h3" className={s.mainTitle}>
          Выгодные предложения этой недели
        </Title>

        <div className={s.profit}>
          <div className={s.banner}>
            <div className={s.title}>Вы можете приобрести эти бренды с 20% скидкой</div>

            <Link href="#" className={s.link}>
              Посмотреть больше брендов <DoubleArrowIcon />
            </Link>
          </div>

          <CardUnautorized2Big />

          <CardUnautorized2Big />

          <CardUnautorized2Big />
        </div>

        <div>
          <Title type="h3" className={s.mainTitle}>
            Трендовые бренды, которые могут вам понравиться
            <Link href="/fashion" className={s.link}>
              <Text style="p3">Смотреть все товары &gt;</Text>
            </Link>
          </Title>
        </div>

        <div className={s.rowBrands}>
          <BrandCard rating="4.9" title="название бренда" className={s.brand} />

          <BrandCard rating="4.9" title="название бренда" className={s.brand} />

          <BrandCard rating="4.9" title="название бренда" className={s.brand} />

          <BrandCard rating="4.9" title="название бренда" className={s.brand} />
        </div>

        <div className={s.mobileRow}>
          <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />

          <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />

          <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />

          <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />
        </div>

        <Link href="/fashion" className={s.linkMob}>
          <Text style="p3">Смотреть все товары &gt;</Text>
        </Link>

        <div className={s.bannerWide}>
          <div className={s.bannerWideHeading}>Не пропустите обновления</div>

          <div className={s.bannerWideDesc}>
            Подпишитесь на наш телеграм-канал, в котором мы пишем обо всех планах и обновлениях
            нашей платформы
          </div>

          <Button preset="thirdly" element="a" href="http://t.me/Leadmono_bot" target="_blank">
            Подписаться
          </Button>
        </div>

        <Title type="h3" className={s.mainTitle}>
          Недавно просмотренные товары
        </Title>

        <div className={s.productRow}>
          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />

          <CardUnautorized1Favorite />
        </div>

        <div>
          <div>
            <Title type="h3" className={s.mainTitle}>
              Что покупают другие магазины *Название категории
              <Link href="/fashion" className={s.link}>
                <Text style="p3">Смотреть все товары &gt;</Text>
              </Link>
            </Title>
          </div>

          <div className={s.rowBrands}>
            <BrandCard rating="4.9" title="название бренда" className={s.brand} />

            <BrandCard rating="4.9" title="название бренда" className={s.brand} />

            <BrandCard rating="4.9" title="название бренда" className={s.brand} />

            <BrandCard rating="4.9" title="название бренда" className={s.brand} />
          </div>

          <div className={s.mobileRow}>
            <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />

            <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />

            <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />

            <BrandCardMobile brandName="" imagePath="" minPrice="" publishedProducts={10} />
          </div>

          <Link href="/fashion" className={s.linkMob}>
            <Text style="p3">Смотреть все товары &gt;</Text>
          </Link>
        </div>

        <div>
          <Title type="h3" className={s.mainTitle}>
            Лучшие варианты для вас
            <Link href="/fashion" className={s.link}>
              <Text style="p3">Смотреть все товары &gt;</Text>
            </Link>
          </Title>
        </div>

        <div>
          <div className={s.cards}>
            <CardUnautorized1Favorite />

            <CardUnautorized1Favorite />

            <CardUnautorized1Favorite />

            <CardUnautorized1Favorite />

            <CardUnautorized1Favorite />
          </div>

          <Link href="/fashion" className={s.linkMob}>
            <Text style="p3">Смотреть все товары &gt;</Text>
          </Link>
        </div>

        <EndlessBackground />
      </div>
    </CommonGuestLayout>
  );
};
