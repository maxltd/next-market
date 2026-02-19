import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { useStoreRegisterBusinessCategoriesMutation } from '@/fsd/entities/buyers/store/buyer-register.api';
import { ECategoryReferencedType } from '@/fsd/entities/categories/model/types';
import { useGetBuyerBusinessCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { SellerCards } from '@/fsd/widgets/SellerCard';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './BusinessCategoriesPage.module.scss';

export const BusinessCategoriesPage: FC = () => {
  const { categoriesBuyer } = useCurrentAccount();
  const { data: businessCategories } = useGetBuyerBusinessCategoriesQuery();
  const [storeRegisterBusinessCategories] = useStoreRegisterBusinessCategoriesMutation();
  const router = useRouter();

  const [selectedCategoriesIds, setSelectedCategoriesIds] = useState<string[]>(
    () =>
      categoriesBuyer
        ?.filter((c) => c.category_type === ECategoryReferencedType.business)
        .map((c) => c.id) ?? []
  );

  const handleStore = async () => {
    if (selectedCategoriesIds.length) {
      try {
        const response = await storeRegisterBusinessCategories({
          categories: selectedCategoriesIds
        }).unwrap();

        if (response.success) {
          router.push('/welcome/buyer/shops');
        } else {
          toast.error('Не удалось сохранить категории');
        }
      } catch (e) {
        console.error(e);
        toast.error('Не удалось сохранить категории');
      }
    }
  };

  const categories = businessCategories?.data ?? [];

  useEffect(() => {
    setSelectedCategoriesIds(
      categoriesBuyer
        ?.filter((c) => c.category_type === ECategoryReferencedType.business)
        .map((c) => c.id) ?? []
    );
  }, [categoriesBuyer]);

  return (
    <WelcomeLayout step="1" steps="7" heading="Добро пожаловать! Давайте познакомимся.">
      <div className={s.content_wrapper}>
        <Text style="p1" className={s.subheader}>
          На чем специализируется ваш бизнес?
        </Text>

        <div className={s.card_wrapper}>
          <SellerCards
            limit={categories.length || 1}
            activeItemIds={selectedCategoriesIds}
            setActiveItemIds={setSelectedCategoriesIds}
            items={categories}
          />
        </div>

        <Button
          disabled={!selectedCategoriesIds.length}
          className="special"
          preset="thirdly"
          onClick={handleStore}
        >
          ДАЛЕЕ
        </Button>
      </div>
    </WelcomeLayout>
  );
};
