import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, ReactNode, useMemo, useState } from 'react';

import {
  useGetCategoriesMetaQuery,
  useGetPublicCategoriesQuery
} from '@/fsd/entities/categories/store/categories.api';
import { useGetShowcasesForCategoriesQuery } from '@/fsd/entities/showcases/store/showcases-public-api';

import { Title } from '@/fsd/shared/ui/Typography/Title';
import { AllCategories } from '@/fsd/widgets/AllCategories';
import { BackButtonWithIcon } from '@/fsd/widgets/BackButtonWithIcon/';
import { SortUnderSubCategoryName } from '@/fsd/widgets/SortUnderSubCategoryName';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';

import { BrandSelection } from './BrandSelection/BrandSelection';
import { SortCategories } from './SortCategories/SortCategories';

import { FiltersSection } from '@/fsd/pages/categories/CategoryPage/FiltersSection/FiltersSection';
import { CategoriesMenuIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/CategoriesMenuIcon';
import { FilterIcon } from '@/fsd/widgets/layouts/CommonBrandLayout/icons/FilterIcon';
import { CommonMobileFilterLayout } from '@/fsd/widgets/layouts/CommonMobileFilterLayout';
import s from './CategoryPage.module.scss';

export const CategoryPage: FC = () => {
  const router = useRouter();

  const categoriesChunks = router.asPath.split('/').filter(Boolean);

  const { data: showcasesData, isLoading } = useGetShowcasesForCategoriesQuery(categoriesChunks);
  const { data: categoriesMetaData } = useGetCategoriesMetaQuery(categoriesChunks);
  const { data: categoriesData } = useGetPublicCategoriesQuery();

  const { lastCategory, breadcrumbs } = useMemo(() => {
    const breadcrumbs: ReactNode[] = [];

    if (
      !categoriesMetaData ||
      !categoriesData ||
      !categoriesMetaData.data.categories.length ||
      !categoriesData.data.length
    ) {
      return {
        lastCategory: null,
        breadcrumbs
      };
    }

    const firstCategory = categoriesMetaData.data.categories[0];
    const lastCategory =
      categoriesMetaData.data.categories[categoriesMetaData.data.categories.length - 1];

    if (firstCategory) {
      breadcrumbs.push(
        <Link href={`/${firstCategory.path}`} key={firstCategory.path}>
          Категории товаров
        </Link>
      );
    }

    categoriesMetaData.data.categories.slice(1).forEach((c) => {
      breadcrumbs.push(
        <Link href={`/${c.path}`} key={c.id}>
          {c.title}
        </Link>
      );
    });

    return {
      lastCategory,
      breadcrumbs
    };
  }, [categoriesMetaData, categoriesData]);

  const topLevelCategories =
    lastCategory && categoriesData
      ? categoriesData.data.filter((c) => c.parent_id && c.parent_id === lastCategory.id)
      : [];

  const [isFilterSidebarOpened, setIsFilterSidebarOpened] = useState(false);
  const [isCategorySidebarOpened, setIsCategorySidebarOpened] = useState(false);

  return (
    <CommonGuestLayout>
      <section className={s.section}>
        <BackButtonWithIcon>{breadcrumbs}</BackButtonWithIcon>

        <Title className={s.header} type="h2">
          {!lastCategory || !lastCategory.title ? 'Все категории товаров' : lastCategory?.title}
        </Title>

        <div className={s.ignorePadding}>
          {topLevelCategories.length > 0 && <AllCategories items={topLevelCategories} />}
        </div>

        <div className={s.contentWrapper}>
          <div className={s.menuList}>
            {topLevelCategories.length > 0 ? (
              <SortCategories categories={topLevelCategories} />
            ) : (
              <SortUnderSubCategoryName
                categories={categoriesData ? categoriesData.data : []}
                hierarhy={categoriesMetaData ? categoriesMetaData.data.categories : []}
              />
            )}
          </div>

          <div className={s.content}>
            <div className={s.controlsSection}>
              <Button preset="secondary" onClick={() => setIsFilterSidebarOpened(true)}>
                <FilterIcon />
                Фильтры
              </Button>

              <Button preset="secondary" onClick={() => setIsCategorySidebarOpened(true)}>
                <CategoriesMenuIcon />
                Категории
              </Button>
            </div>

            <div className={s.filtersSection}>
              <FiltersSection />
            </div>

            <BrandSelection
              showcases={showcasesData ? showcasesData.data : []}
              isLoading={isLoading}
            />
          </div>
        </div>
      </section>

      <CommonMobileFilterLayout
        opened={isFilterSidebarOpened}
        onClick={() => setIsFilterSidebarOpened(false)}
        noSearch={true}
      >
        <FiltersSection />
      </CommonMobileFilterLayout>

      <CommonMobileFilterLayout
        opened={isCategorySidebarOpened}
        onClick={() => setIsCategorySidebarOpened(false)}
        noSearch={true}
        noButtons={true}
        title="Категории"
      >
        <SortCategories categories={topLevelCategories} title={''} />
      </CommonMobileFilterLayout>
    </CommonGuestLayout>
  );
};
