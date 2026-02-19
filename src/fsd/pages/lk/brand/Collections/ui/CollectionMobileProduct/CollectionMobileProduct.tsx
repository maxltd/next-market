import Image from 'next/image';
import { FC } from 'react';

import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { Button } from '@/uix/components/buttons';
import { CaretDownFilledIcon } from '@/uix/icons/CaretDownFilledIcon';

import s from './CollectionMobileProduct.module.scss';

export interface ICollectionParameters {
  showcaseName: string;
  collectionName: string;
  dateOfCreate: string;
  imagePath?: string;
}

interface IProps {
  items: ICollectionParameters[];
}

export const CollectionMobileProduct: FC<IProps> = ({ items }) => (
  <section className={s.wrapper}>
    {items.map((product, index) => (
      <div className={s.item} key={index}>
        <div className={s.row}>
          <Image
            src={product.imagePath || '/assets/images/temp-img-brand-4.png'}
            width={40}
            height={40}
            alt="product-image"
            className={s.image}
          />

          <h6>{product.collectionName}</h6>

          <Checkbox className={s.checkbox} />
        </div>

        <h6>Витрина</h6>

        <p>{product.showcaseName}</p>

        <h6>Создана</h6>

        <p>{product.dateOfCreate}</p>

        <Button preset="secondarySm" className="special">
          Изменить
        </Button>
      </div>
    ))}

    <div className={s.pagination}>
      <div className={s.pages}>
        <ChevronLeftIcon />

        <p>1</p>

        <ChevronLeftIcon className={s.svgRotate} />
      </div>

      <div className={s.paginationDropdown}>
        <Button preset="secondarySm">
          10 на странице
          <CaretDownFilledIcon />
        </Button>
      </div>

      {/* <DropdownSimple
        preset="default"
        placeholder="10 на странице"
        options={[
          { label: '10 на странице', value: '10 на странице' },
          { label: '100 на странице', value: '100 на странице' },
          { label: '250 на странице', value: '250 на странице' }
        ]}
      /> */}
    </div>
  </section>
);
