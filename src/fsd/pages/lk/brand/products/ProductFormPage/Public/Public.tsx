import Image from 'next/image';
import { FC, ReactNode, useMemo } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { useGetPublicCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { EPublishType } from '@/fsd/entities/products/model/types';
import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { Button } from '@/uix/components/buttons';
import { DropdownSimple, TTDropdownSimpleOption } from '@/uix/components/controls/DropdownSimple';
import { FormGalleryGrid } from '@/uix/components/controls/FormGalleryGrid';
import { RadioButton } from '@/uix/components/controls/RadioButton';
import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { TFormControllers, TFormFile } from '@/uix/forms/types';
import { ChevronRightOutlineIcon } from '@/uix/icons/ChevronRightOutlineIcon';

import s from './Public.module.scss';

interface IProps {
  controllers: TFormControllers;
  showcases: IShowcaseOwnedItem[];
  saving?: boolean;
  onPublishBtnClick: () => void;
}

const getCategoryLabel = (category: ICategory, categories: ICategory[]): ReactNode => {
  if (!category.parent_id) {
    return null;
  }

  const title = category.title[0].toUpperCase() + category.title.substring(1);

  if (!category.parent_id) {
    return title;
  }

  const parent = categories.find((c) => c.id === category.parent_id);

  return (
    <span className={s.categoryLabel}>
      {parent ? getCategoryLabel(parent, categories) : ''}

      {!!parent && !!parent.parent_id && <ChevronRightOutlineIcon />}

      {title}
    </span>
  );
};

export const Public: FC<IProps> = ({ controllers, showcases, saving, onPublishBtnClick }) => {
  const { data: categoriesData } = useGetPublicCategoriesQuery();

  const gallery = controllers.gallery.value as TFormFile[];
  const firstImage = gallery && gallery.length ? gallery[0].path : null;

  const showcasesOptions = useMemo(
    () =>
      showcases.map<TTDropdownSimpleOption>((s) => ({ label: s.shop_name || s.id, value: s.id })),
    [showcases]
  );

  const categoriesOptions = useMemo(() => {
    const categories = categoriesData ? categoriesData.data : [];

    if (!categories.length) {
      return [];
    }

    const firstRoot = categories.find((c) => !c.parent_id);

    if (!firstRoot) {
      return [];
    }

    const isChildOfRoot = (c: ICategory) => {
      if (c.parent_id === firstRoot.id) {
        return true;
      }

      if (c.parent_id) {
        const parent = categories.find((sc) => sc.id === c.parent_id);

        if (parent && isChildOfRoot(parent)) {
          return true;
        }
      }

      return false;
    };

    return (
      categories.filter(isChildOfRoot).map<TTDropdownSimpleOption>((c) => ({
        label: getCategoryLabel(c, categories),
        value: c.id
      })) || []
    );
  }, [categoriesData]);

  return (
    <section className={s.public}>
      <div className={s.publish_product}>
        <Image width={324} height={324} src={firstImage || '/assets/images/crop.png'} alt="" />

        <div className={s.publish_product__content}>
          <RadioButton
            preset="default"
            label="Общедоступный"
            value={EPublishType.PUBLIC}
            controller={controllers.publish_type}
          />

          <RadioButton
            preset="default"
            label="Только для заказов вручную"
            className={s.radio}
            value={EPublishType.MANUAL_ORDERS}
            controller={controllers.publish_type}
          />

          <RadioButton
            preset="default"
            label="Не опубликован"
            className={s.radio}
            value={EPublishType.NOT_PUBLISHED}
            controller={controllers.publish_type}
          />

          <Button preset="thirdly" onClick={onPublishBtnClick} className={s.btn} disabled={saving}>
            Сохранить
          </Button>
        </div>
      </div>

      <div className={s.table}>
        <div className={s.table__content}>
          <div className={s.inputsRow}>
            <SmartTextField
              label="Название товара*"
              placeholder="Введите название товара"
              preset="input"
              controller={controllers.title}
            />

            <DropdownSimple
              preset="default"
              label="Витрина*"
              placeholder="Выберите витрину"
              controller={controllers.showcase_id}
              options={showcasesOptions}
            />
          </div>

          <SmartTextField
            label="Описание"
            placeholder="Введите описание вашего товара"
            type="textarea"
            preset="textareaMd"
            controller={controllers.description}
          />

          <DropdownSimple
            className={s.categoryField}
            preset="default"
            label="Категория*"
            placeholder="Выберите категорию"
            controller={controllers.category_id}
            options={categoriesOptions}
          />

          <SimpleFileField
            className={s.defaultImage}
            preset="defaultImage"
            label="Изображение товара"
            placeholder="Файл не выбран"
            helpText="Вы можете добавить несколько изображений одновременно используя CMD/CNTR+клик мыши"
            controller={controllers.gallery}
            multiple
          />

          <SimpleFileField
            className={s.defaultImageMob}
            preset="defaultImageMob"
            label="Изображение товара"
            placeholder="Файл не выбран"
            helpText="Вы можете добавить несколько изображений одновременно используя CMD/CNTR+клик мыши"
            controller={controllers.gallery}
            multiple
          />

          <FormGalleryGrid preset="default" controller={controllers.gallery} />
        </div>
      </div>
    </section>
  );
};
