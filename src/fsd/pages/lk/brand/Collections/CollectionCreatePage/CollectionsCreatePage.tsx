import { plainToInstance } from 'class-transformer';
import Image from 'next/image';
import { FC, useMemo, useState } from 'react';

import { ProductOwnedClass } from '@/fsd/entities/products/model/product-owned.class';
import { useGetProductsQuery } from '@/fsd/entities/products/store/products-owned';
import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { TrashIcon } from '@/fsd/shared/assets/icons/TrashIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { Box } from '@/fsd/shared/ui/Box';
import { AddProductModal } from '@/fsd/shared/ui/Modal/AddProductModal/AddProductModal';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { DropdownSimple, TTDropdownSimpleOption } from '@/uix/components/controls/DropdownSimple';
import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import { CompleteSteps, ReturnBackButton } from '../../components';
import { CollectionsCreateMobileProduct } from '../ui/CollectionsCreateMobileProduct/CollectionsCreateMobileProduct';

import s from './CollectionsCreatePage.module.scss';

interface IProps {
  mode: 'all' | 'published' | 'not-published' | 'sold-out' | 'bestsellers' | 'ordered';
}

const emptyShowcases: IShowcaseOwnedItem[] = [];

export const CollectionsCreatePage: FC<IProps> = ({ mode }) => {
  const [isAddProductModalVisible, setIsAddProductModalVisible] = useState(false);

  const { data: showcasesData } = useGetShowcasesQuery();

  const handleAddProductModal = () => {
    setIsAddProductModalVisible((isAddProductModalVisible) => !isAddProductModalVisible);
  };

  const { data: productsData } = useGetProductsQuery(null, {
    skip: !['all', 'not-published'].includes(mode)
  });

  const products = useMemo(
    () => (productsData ? productsData.data.map((p) => plainToInstance(ProductOwnedClass, p)) : []),
    [productsData]
  );
  const showcases = showcasesData ? showcasesData.data : emptyShowcases;

  const showcasesOptions = useMemo(
    () =>
      showcases.map<TTDropdownSimpleOption>((s) => ({ label: s.shop_name || s.id, value: s.id })),
    [showcases]
  );

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <div className={s.heading}>
        <ReturnBackButton linkText="Панель приборов" heading="Новая коллекция" href="/lk/brand" />

        <Button preset="thirdly">добавить коллекцию</Button>
      </div>

      <div className={s.columns}>
        <div className={s.column}>
          <div className={s.left}>
            <h5 className={s.title}>Коллекция</h5>

            <p className={s.subtitle}>
              С помощью «Коллекции» вы можете группировать товары по своему усмотрению. Вы можете
              показать их как коллекции на витрине вашего магазина, например «Летняя коллекция» или
              «Подарки на день рождения»
            </p>
          </div>

          <div className={s.right}>
            <Box>
              <SmartTextField
                // controller={controllers.shop_name}
                preset="input"
                placeholder="Название коллекции"
                label="Имя"
              />

              <SmartTextField
                // controller={controllers.description}
                preset="textarea"
                placeholder="Название коллекции"
                label="Описание"
              />

              <DropdownSimple
                preset="default"
                className={s.dropdown}
                // controller={controllers.showcase_id}
                options={showcasesOptions}
                label="Витрина*"
                placeholder="Выберите вариант"
              />
            </Box>
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <h5 className={s.title}>Коллекция фото впечатлений</h5>

            <p className={s.subtitle}>
              Пожалуйста, загрузите до 8 фотографий высокого качества, которые представляют эту
              коллекцию.
              <br />

              <br />
              Они отобразятся на странице коллекции витрины магазина и станут дополнительным
              источником вдохновения.
            </p>
          </div>

          <div className={s.right}>
            <div className={s.imagesFlex}>
              <SimpleFileField
                className={s.fileFieldMob}
                preset="defaultImageMob"
                placeholder="Файл не выбран"
              />

              <div className={s.imageBox}>
                <Image
                  className={s.image}
                  src={`/assets/images/temp-img-brand.png`}
                  alt="category-image"
                  width={200}
                  height={200}
                />

                <TrashIcon className={s.trashIcon} />
              </div>

              <div className={s.imageBox}>
                <Image
                  className={s.image}
                  src={`/assets/images/temp-img-brand-2.png`}
                  alt="category-image"
                  width={200}
                  height={200}
                />

                <TrashIcon className={s.trashIcon} />
              </div>

              <div className={s.imageBox}>
                <Image
                  className={s.image}
                  src={`/assets/images/temp-img-brand-3.png`}
                  alt="category-image"
                  width={200}
                  height={200}
                />

                <TrashIcon className={s.trashIcon} />
              </div>

              <div className={s.imageBox}>
                <Image
                  className={s.image}
                  src={`/assets/images/temp-img-brand-4.png`}
                  alt="category-image"
                  width={200}
                  height={200}
                />

                <TrashIcon className={s.trashIcon} />
              </div>
            </div>

            <Box className={s.boxMobileContent}>
              <SimpleFileField preset="defaultImage" placeholder="Выберите файл" />

              <p className={s.subtext}>
                Вы можете добавить несколько изображений одновременно используя CMD/CNTR+клик мыши
              </p>
            </Box>
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <h5 className={s.title}>Продукты</h5>

            <p className={s.subtitle}>Выберите продукты, которые вы хотите добавить в коллекцию</p>
          </div>

          <div className={s.right}>
            <Box>
              <div className={s.boxHeading}>
                <p className={s.title}>Продукты</p>

                <Button
                  preset="secondary"
                  className="uix-x-button-size-m"
                  onClick={handleAddProductModal}
                >
                  ДОБАВИТЬ
                </Button>
              </div>

              {products.map((product) => (
                <CollectionsCreateMobileProduct
                  key={product.id}
                  ProductName={product.title}
                  showcaseName={product.showcase?.shop_name || null}
                  imagePath={product.main_photo_file?.path || null}
                />
              ))}

              {Boolean(products.length) ? (
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>
                        <Checkbox size="sm" />
                        название
                      </th>

                      <th>Создан</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td className={s.boxFlex}>
                          <Checkbox size="sm" />

                          <div className={s.flex}>
                            <Image
                              src={product.main_photo_file?.path || '/assets/images/stub.png'}
                              alt="category-image"
                              width={40}
                              height={40}
                            />

                            <div>
                              <p className={s.title}>{product.title}</p>

                              <p className={s.subtitle}>{product.title}</p>
                            </div>
                          </div>
                        </td>

                        <td>{product.showcase?.shop_name || 'Нет витрины'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className={s.boxContent}>
                  <p>В вашей коллекции пока нет продуктов, добавьте их</p>

                  <Button onClick={handleAddProductModal} preset="thirdly">
                    ДОБАВИТЬ
                  </Button>
                </div>
              )}
            </Box>
          </div>
        </div>
      </div>

      <div className={s.btn}>
        <Button preset="thirdly">СОЗДАТЬ КОЛЛЕКЦИЮ</Button>
      </div>

      <AddProductModal opened={isAddProductModalVisible} onClose={handleAddProductModal} />
    </CommonBrandLayout>
  );
};
