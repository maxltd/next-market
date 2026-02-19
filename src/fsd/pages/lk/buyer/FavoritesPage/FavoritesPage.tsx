import { ChangeEvent, FC, useState } from 'react';

import { sortItems } from '@/fsd/__mocks__/sortItems';
import { Sort } from '@/fsd/shared/ui/Filters/Sort';
import { FastBuyModal } from '@/fsd/shared/ui/Modal/FastBuyModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { AuthorizedCardFirst, IProductAuthCardFirst } from '@/fsd/widgets/AuthorizedCard';
import { SearchIcon } from '@/fsd/widgets/Header/components/InputSearch/icons/SearchIcon';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';
import { Button } from '@/uix/components/buttons';

import s from './FavoritesPage.module.scss';

export const FavoritesPage: FC = () => {
  const [isFastBuyModalVisible, setIsFastBuyModalVisible] = useState(false);
  const [inputValue, setInputValue] = useState<string>('');

  const handleClickFastBuyModal = () => {
    setIsFastBuyModalVisible(!isFastBuyModalVisible);
  };

  const productsArray: IProductAuthCardFirst[] = [
    // {
    //   onClick: handleClickFastBuyModal,
    //   brandName: 'от Botanica Spices BNL',
    //   imageProductLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
    //   minPrice: 2.19,
    //   maxPrice: 20.37,
    //   productName: 'Кусочек имбиря',
    //   retailPrice: 3.75,
    //   subtitle: 'Купи 12, получи скидку 8%',
    //   count: '3,75',
    //   id: 1
    // },
    // {
    //   onClick: handleClickFastBuyModal,
    //   brandName: 'от Big big',
    //   imageProductLink: '/assets/images/stub.png',
    //   minPrice: 20019,
    //   maxPrice: 140037,
    //   productName: 'Игрушка',
    //   retailPrice: 3.75,
    //   subtitle: 'Купи 12, получи скидку 8%',
    //   count: '3,75',
    //   id: 2
    // },
    // {
    //   onClick: handleClickFastBuyModal,
    //   brandName: 'от Botanica Spices BNL',
    //   imageProductLink: '/assets/images/AuthorizedCardFirst/bg.jpg',
    //   minPrice: 2.19,
    //   maxPrice: 20.37,
    //   productName: 'Кусочек имбиря',
    //   retailPrice: 3.75,
    //   subtitle: 'Купи 12, получи скидку 8%',
    //   count: '3,75',
    //   id: 3
    // },
    // {
    //   onClick: handleClickFastBuyModal,
    //   brandName: 'от Big big',
    //   imageProductLink: '/assets/images/stub.png',
    //   minPrice: 20019,
    //   maxPrice: 140037,
    //   productName: 'Игрушка',
    //   retailPrice: 3.75,
    //   subtitle: 'Купи 12, получи скидку 8%',
    //   count: '3,75',
    //   id: 4
    // },
    // {
    //   onClick: handleClickFastBuyModal,
    //   brandName: 'от Big big',
    //   imageProductLink: '/assets/images/bg.jpg ',
    //   minPrice: 2.19,
    //   maxPrice: 20.37,
    //   productName: 'Игрушка',
    //   retailPrice: 3.75,
    //   subtitle: 'Купи 12, получи скидку 8%',
    //   count: '3,75',
    //   id: 5
    // }
  ];

  return (
    <CommonBuyerLayout>
      <Title type="h3">Избранное</Title>

      {!!productsArray.length && (
        <div className={s.row}>
          <div className={s.item}>
            <Sort title="Бренд" items={sortItems} />
          </div>

          <div className={s.item}>
            <Sort title="Категория" items={sortItems} />
          </div>

          <div className={s.inputWrapper}>
            <input
              onChange={(e: ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
              type="text"
              placeholder="Искать в избранном"
            />

            <SearchIcon />
          </div>
        </div>
      )}

      {productsArray.length ? (
        <div className={s.items}>
          {productsArray
            .filter((card) => card.productName.toLowerCase().includes(inputValue.toLowerCase()))
            .map((prod) => (
              <AuthorizedCardFirst
                key={prod.id}
                id={prod.id}
                onClick={prod.onClick}
                brandName={prod.brandName}
                imageProductLink={prod.imageProductLink}
                maxPrice={prod.maxPrice}
                minPrice={prod.minPrice}
                productName={prod.productName}
                retailPrice={prod.retailPrice}
                subtitle={prod.subtitle}
              />
            ))}
        </div>
      ) : (
        <>
          <Text className={s.text}>У вас пока нет избранного</Text>

          <Button className={s.btn} preset="thirdlyLink" href="/fashion">
            Перейти в каталог
          </Button>
        </>
      )}

      <FastBuyModal opened={isFastBuyModalVisible} onClose={handleClickFastBuyModal} />
    </CommonBuyerLayout>
  );
};
