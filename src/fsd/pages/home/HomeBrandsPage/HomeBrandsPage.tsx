import Link from 'next/link';
import { FC, useMemo } from 'react';

import { useGetPublicCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { useGetPopularShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { AdvantagesRow } from '@/fsd/widgets/AdvantagesRow';
import { BrandCard } from '@/fsd/widgets/ProductCards/BrandCard';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';

import { EndlessBackground } from '../../User/components/EndlessBackground/EndlessBackground';
import { DoubleArrowIcon } from '../HomeBuyersPage/DoubleArrowIcon';

import s from './HomeBrandsPage.module.scss';

const womanCategoriesPaths = [
  'fashion/zhenskaya-odezhda',
  'fashion/zhenskie-aksessuary',
  'fashion/zhenskaya-obuv',
  'fashion/zhenskaya-krasota'
];

export const HomeBrandsPage: FC = () => {
  const { accountBrand } = useCurrentAccount();
  const { data: popularShowcasesData } = useGetPopularShowcasesQuery();
  const { data: categoriesData } = useGetPublicCategoriesQuery();

  const popularShowcases = popularShowcasesData ? popularShowcasesData.data : [];

  const womanCategories = useMemo(
    () =>
      categoriesData
        ? categoriesData.data.filter((c) => womanCategoriesPaths.includes(c.path))
        : [],
    [categoriesData]
  );

  return (
    <CommonGuestLayout>
      <div className={s.container}>
        <Title className={s.title} type="h3">
          Привет, {accountBrand?.name}, рады тебя видеть
        </Title>

        <AdvantagesRow />

        <Title type="h3" className={s.mainTitle}>
          Присоединились на этой неделе
        </Title>

        <div className={s.profit}>
          <div className={s.banner}>
            <div className={s.title}>Вы можете приобрести эти бренды с 20% скидкой</div>

            <Link href="/fashion" className={s.link}>
              Посмотреть больше брендов <DoubleArrowIcon />
            </Link>
          </div>

          {popularShowcases.slice(0, 3).map((s: any) => (
            <BrandCard
              key={s.id}
              href={`/brands/${s.id}`}
              title={s.shop_name}
              minOrderSum={s.min_order_sum}
              productsCount={s.published_products_count}
              image={s.logo_file?.path}
            />
          ))}
        </div>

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

        <div>
          <Title type="h3" className={s.mainTitle}>
            Категории товаров для вас
          </Title>
        </div>

        <div className={s.profit2}>
          {womanCategories.map((c) => (
            <BrandCard
              className={s.item2}
              key={c.id}
              image={c.image}
              href={`/${c.path}`}
              title={c.title}
              onlyTitleMode
            />
          ))}
        </div>

        <EndlessBackground />
      </div>
    </CommonGuestLayout>
  );
};
