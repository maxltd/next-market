import { FC } from 'react';

import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Button } from '@/uix/components/buttons';

import s from './BrandWelcomeScreen.module.scss';

interface IProps {
  showcase?: IShowcaseOwnedItem | null;
}

export const BrandWelcomeScreen: FC<IProps> = ({ showcase }) => {
  const { accountBrand } = useCurrentAccount();

  return (
    <>
      <div
        className={s.background}
        style={
          showcase?.banner_file ? { backgroundImage: `url(${showcase.banner_file.path})` } : {}
        }
      >
        <div className={s.wrapper}>
          <div
            className={s.brandImage}
            style={
              showcase?.logo_file ? { backgroundImage: `url(${showcase.logo_file.path})` } : {}
            }
          />

          <div>
            <h3 className={s.brandname}>{showcase?.shop_name}</h3>

            <p className={s.city}>{accountBrand ? accountBrand.city : ''}</p>
          </div>

          <div className={s.buttons}>
            <Button preset="thirdly">подписаться</Button>

            <Button preset="primarySolid">Связаться</Button>
          </div>
        </div>
      </div>

      <div>
        <h3 className={s.brandnameMobile}>{showcase?.shop_name}</h3>

        <p className={s.cityMobile}>{accountBrand ? accountBrand.city : ''}</p>
      </div>

      <div className={s.buttonsMobile}>
        <Button preset="thirdly">подписаться</Button>

        <Button preset="secondary">Связаться</Button>
      </div>
    </>
  );
};
