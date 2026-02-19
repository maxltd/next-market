import Image from 'next/image';
import { FC } from 'react';

import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { Rating } from '@/fsd/shared/ui/Rating';
import { Button } from '@/uix/components/buttons';

import s from './ProductShowcaseDetails.module.scss';

interface IProps {
  showcase: IShowcasePublic;
}

export const ProductShowcaseDetails: FC<IProps> = ({ showcase }) => {
  const gallery = showcase.gallery || [];

  return (
    <section className={s.section}>
      <div className={s.wrapper}>
        <div className={s.logoSection}>
          <div className={s.logoSection__wrapper}>
            <Image
              className={s.logo}
              src={showcase.logo_file?.path || '/assets/images/stub.png'}
              alt=""
              width={112}
              height={112}
            />

            <div className={s.description}>
              <h3 className={s.descriptionTitle}>{showcase.shop_name}</h3>

              <Rating value={5} />

              <Button className="uix-x-button-secondary uix-x-button-margin-top-small uix-x-button-size-m">
                Подписаться
              </Button>
            </div>
          </div>

          <p className={s.contentText}>{showcase.short_brand_description}</p>

          <div className={s.btnForm}>
            <Button preset="thirdlyLink" href={`/brands/${showcase.id}/about`}>
              Узнать больше о бренде
            </Button>

            <Button preset="secondaryLink" href={`/brands/${showcase.id}`}>
              смотреть все продукты
            </Button>
          </div>
        </div>

        <div className={s.image__wrapper}>
          <Image
            className={s.image}
            src={gallery[0]?.path || '/assets/images/crop.png'}
            alt=""
            width={340}
            height={340}
          />

          <Image
            className={s.image}
            src={gallery[2]?.path || '/assets/images/crop.png'}
            alt=""
            width={340}
            height={340}
          />
        </div>
      </div>
    </section>
  );
};
