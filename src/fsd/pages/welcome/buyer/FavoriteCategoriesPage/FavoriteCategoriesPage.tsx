import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { useStoreRegisterFavoriteCategoriesMutation } from '@/fsd/entities/buyers/store/buyer-register.api';
import { ECategoryReferencedType } from '@/fsd/entities/categories/model/types';
import { useGetBuyerFavoritesCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { SellerCards } from '@/fsd/widgets/SellerCard';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout';
import { Button } from '@/uix/components/buttons';

import s from './FavoriteCategoriesPage.module.scss';

export const FavoriteCategoriesPage: FC = () => {
  const router = useRouter();
  const { categoriesBuyer } = useCurrentAccount();
  const { data: favoritesCategories } = useGetBuyerFavoritesCategoriesQuery();
  const [storeRegisterFavoriteCategories] = useStoreRegisterFavoriteCategoriesMutation();

  const [selectedCategoriesIds, setSelectedCategoriesIds] = useState<string[]>(
    () =>
      categoriesBuyer
        ?.filter((c) => c.category_type === ECategoryReferencedType.favorite)
        .map((c) => c.id) ?? []
  );

  const handleStore = async () => {
    if (selectedCategoriesIds.length) {
      try {
        const response = await storeRegisterFavoriteCategories({
          categories: selectedCategoriesIds
        }).unwrap();

        if (response.success) {
          router.push('/welcome/buyer/success');
        } else {
          toast.error('Не удалось сохранить категории');
        }
      } catch (e) {
        console.error(e);
        toast.error('Не удалось сохранить категории');
      }
    }
  };

  useEffect(() => {
    setSelectedCategoriesIds(
      categoriesBuyer
        ?.filter((c) => c.category_type === ECategoryReferencedType.favorite)
        .map((c) => c.id) ?? []
    );
  }, [categoriesBuyer]);

  return (
    <WelcomeLayout step="7" steps="7" heading="Выберите интересующие категории (макс 4)">
      <div className={s.card_wrapper}>
        <SellerCards
          limit={4}
          activeItemIds={selectedCategoriesIds}
          setActiveItemIds={setSelectedCategoriesIds}
          items={favoritesCategories?.data ?? []}
        />
      </div>

      <div className={s.btns}>
        <Button
          className="uix-x-button-secondary"
          element={Link}
          href="/welcome/buyer/company-location"
        >
          НАЗАД
        </Button>

        <Button disabled={!selectedCategoriesIds.length} preset="thirdly" onClick={handleStore}>
          ДАЛЕЕ
        </Button>
      </div>
    </WelcomeLayout>
  );
};
