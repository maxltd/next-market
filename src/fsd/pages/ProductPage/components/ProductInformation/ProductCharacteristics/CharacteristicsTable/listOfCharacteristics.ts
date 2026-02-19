import { IProductVariantPublic } from '@/fsd/entities/products/model/types';

type List = {
  title: string;
  key: keyof IProductVariantPublic;
};

const listOfCharacteristics: List[] = [
  {
    title: 'Артикул',
    key: 'vendor_code'
  },
  {
    title: 'Материал',
    key: 'material'
  },
  {
    title: 'Размер',
    key: 'size'
  },
  {
    title: 'Цвет',
    key: 'color'
  },
  {
    title: 'Вес',
    key: 'weight'
  },
  {
    title: 'Длина',
    key: 'length'
  },
  {
    title: 'Ширина',
    key: 'width'
  },
  {
    title: 'Высота',
    key: 'height'
  },
  {
    title: 'Диаметр',
    key: 'diameter'
  },
  {
    title: 'Объем',
    key: 'volume'
  },
  {
    title: 'Другое',
    key: 'other'
  }
];

export const getCharacteristics = (variant: IProductVariantPublic) => {
  return listOfCharacteristics
    .map((item) => {
      if (item.key in variant) {
        return {
          title: item.title,
          value: variant[item.key] || '-'
        };
      }

      return null;
    })
    .filter((item) => item);
};
