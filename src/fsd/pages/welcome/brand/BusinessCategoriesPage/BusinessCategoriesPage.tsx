import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { useStoreRegisterBusinessCategoriesMutation } from '@/fsd/entities/brands/store/brand-register.api';
import { useGetBrandBusinessCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { SellerCards } from '@/fsd/widgets/SellerCard';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './BusinessCategoriesPage.module.scss';

export const BusinessCategoriesPage: FC = () => {
  const { data: businessCategories } = useGetBrandBusinessCategoriesQuery();
  const [storeRegisterBusinessCategories] = useStoreRegisterBusinessCategoriesMutation();
  const router = useRouter();
  const { categoriesBrand } = useCurrentAccount();

  const [activeItemIds, setActiveItemIds] = useState<string[]>(
    () => categoriesBrand?.map((c) => c.id) ?? []
  );

  const handleStore = async () => {
    if (activeItemIds.length) {
      try {
        const response = await storeRegisterBusinessCategories({
          categories: activeItemIds
        }).unwrap();

        if (!response.success) {
          toast.error('Не удалось сохранить категории');
        } else {
          router.push('/welcome/brand/retailers');
        }
      } catch (e) {
        console.error(e);
        toast.error('Не удалось сохранить категории');
      }
    }
  };

  const categories = businessCategories?.data ?? [];

  useEffect(() => {
    setActiveItemIds(categoriesBrand?.map((c) => c.id) ?? []);
  }, [categoriesBrand]);

  return (
    <WelcomeLayout
      step="1"
      steps="6"
      heading=" Добро пожаловать! Пожалуйста выберите основную категорию"
    >
      <div className={s.container}>
        <Title className={s.title}> На чем специализируется ваш бизнес?</Title>

        <div className={s.row}>
          <SellerCards
            limit={categories.length || 1}
            svg
            activeItemIds={activeItemIds}
            setActiveItemIds={setActiveItemIds}
            items={categories}
          />

          <div className={s.card} />

          <div className={s.card} />
        </div>

        <Button disabled={!activeItemIds.length} preset="thirdly" onClick={handleStore}>
          ДАЛЕЕ
        </Button>
      </div>
    </WelcomeLayout>
  );
};
