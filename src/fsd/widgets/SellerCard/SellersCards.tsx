import Image from 'next/image';
import { Dispatch, FC, SVGProps, SetStateAction } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { AccessoriesIcon } from '@/fsd/shared/assets/icons/AccessoriesIcon';
import { ChildrenIcon } from '@/fsd/shared/assets/icons/ChildrenIcon';
import { ClothesShoesIcon } from '@/fsd/shared/assets/icons/ClothesShoesIcon';
import { FoodIcon } from '@/fsd/shared/assets/icons/FoodIcon';
import { FurnitureIcon } from '@/fsd/shared/assets/icons/FurnitureIcon';
import { KitchenShoesIcon } from '@/fsd/shared/assets/icons/KitchenShoesIcon';
import { OkayIcon } from '@/fsd/shared/assets/icons/OkayIcon';
import { PersonalCareIcon } from '@/fsd/shared/assets/icons/PersonalCareIcon';
import { StationeryIcon } from '@/fsd/shared/assets/icons/StationeryIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { AccessoriesDecorationsOutlineIcon } from '@/uix/icons/AccessoriesDecorationsOutlineIcon';
import { BabyOutlineIcon } from '@/uix/icons/BabyOutlineIcon';
import { BeautyOutlineIcon } from '@/uix/icons/BeautyOutlineIcon';
import { BooksOutlineIcon } from '@/uix/icons/BooksOutlineIcon';
import { ClothesShoesOutlineIcon } from '@/uix/icons/ClothesShoesOutlineIcon';
import { CookingOutlineIcon } from '@/uix/icons/CookingOutlineIcon';
import { CosmeticsOutlineIcon } from '@/uix/icons/CosmeticsOutlineIcon';
import { FloristryOutlineIcon } from '@/uix/icons/FloristryOutlineIcon';
import { FoodOutlineIcon } from '@/uix/icons/FoodOutlineIcon';
import { FurnitureOutlineIcon } from '@/uix/icons/FurnitureOutlineIcon';
import { GiftBoxOutlineIcon } from '@/uix/icons/GiftBoxOutlineIcon';
import { HorecaOutlineIcon } from '@/uix/icons/HorecaOutlineIcon';
import { InteriorDesignOutlineIcon } from '@/uix/icons/InteriorDesignOutlineIcon';
import { PetsOutlineIcon } from '@/uix/icons/PetsOutlineIcon';
import { SportsRecreationOutlineIcon } from '@/uix/icons/SportsRecreationOutlineIcon';

import s from './SellerCards.module.scss';

const categoriesIcons: Record<string, FC<SVGProps<SVGSVGElement>>> = {
  ClothesShoesIcon,
  FurnitureIcon,
  KitchenShoesIcon,
  FoodIcon,
  ChildrenIcon,
  PersonalCareIcon,
  AccessoriesIcon,
  StationeryIcon,
  CookingOutlineIcon,
  PetsOutlineIcon,
  FloristryOutlineIcon,
  AccessoriesDecorationsOutlineIcon,
  BabyOutlineIcon,
  GiftBoxOutlineIcon,
  FoodOutlineIcon,
  BeautyOutlineIcon,
  SportsRecreationOutlineIcon,
  HorecaOutlineIcon,
  FurnitureOutlineIcon,
  CosmeticsOutlineIcon,
  InteriorDesignOutlineIcon,
  BooksOutlineIcon,
  ClothesShoesOutlineIcon
};

interface IProps {
  svg?: boolean;
  limit?: number;
  items: ICategory[];
  activeItemIds: string[];
  setActiveItemIds: Dispatch<SetStateAction<string[]>>;
}

export const SellerCards: FC<IProps> = ({ activeItemIds, setActiveItemIds, items, limit, svg }) => {
  const handleClick = (currentID: string) => {
    setActiveItemIds((prevActiveItemIds) => {
      if (prevActiveItemIds.includes(currentID)) {
        return prevActiveItemIds.filter((id) => id !== currentID);
      }

      return prevActiveItemIds.length < (limit || 10000)
        ? [...prevActiveItemIds, currentID]
        : prevActiveItemIds;
    });
  };

  return (
    <>
      {items.map(({ title, image, icon, id }) => {
        const Icon = icon ? categoriesIcons[icon] : null;

        if (icon && !Icon) {
          console.error(`Unknown icon: ${icon}`);
        }

        return (
          <div
            className={`${s.businessCard} ${
              activeItemIds.includes(id) ? s.businessCardActive : ''
            }`}
            key={id}
            onClick={() => handleClick(id)}
          >
            {!!image && (
              <Image
                className={!svg ? s.img : s.imgSvg}
                alt={title}
                width={120}
                height={120}
                src={image}
              />
            )}

            {!!Icon && (
              <div className={s.iconOuter}>
                <Icon />
              </div>
            )}

            {activeItemIds.includes(id) && (
              <div className={s.icon}>
                <OkayIcon />
              </div>
            )}

            <Title type="h6" className={s.businessCard_text}>
              {title}
            </Title>
          </div>
        );
      })}
    </>
  );
};
