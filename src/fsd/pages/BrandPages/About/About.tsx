import Image from 'next/image';
import { useRouter } from 'next/router';
import { FC, Fragment } from 'react';

import { useGetShowcaseQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CardUnautorized1Favorite } from '@/fsd/widgets/ProductCards';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';

import { Basket } from '../components/Basket/Basket';
import { HeadBrand } from '../components/HeadBrand/HeadBrand';
import { Reviews } from '../components/Reviews/Reviews';
import { SliderBrand } from './SliderBrand/SliderBrand';

import s from './About.module.scss';

export const About: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: showcaseData } = useGetShowcaseQuery(uid || '', { skip: !uid });

  const showcase = showcaseData ? showcaseData.data.showcase : null;
  const brandAccount = showcaseData ? showcaseData.data.brandAccount : null;

  const descriptionChunks =
    showcase && showcase.description ? showcase.description.trim().split('\n') : null;
  const descriptionChunksLength = descriptionChunks ? descriptionChunks.length : 0;

  return (
    <CommonGuestLayout>
      <div className={s.container}>
        <div className={s.wrapper}>
          {!!showcase && !!brandAccount && (
            <HeadBrand showcase={showcase} brandAccount={brandAccount} />
          )}

          <div className={s.brand}>
            <Title className={s.title}>О БРЕНДЕ</Title>

            {descriptionChunks && (
              <Text style="p2" className={s.text}>
                {descriptionChunks.map((chunk, index) => (
                  <Fragment key={index}>
                    {chunk}

                    {index !== descriptionChunksLength - 1 && <br />}
                  </Fragment>
                ))}
              </Text>
            )}
          </div>

          {!!showcase && !!showcase.gallery && !!showcase.gallery.length && (
            <>
              <div className={s.gallery}>
                <SliderBrand files={showcase.gallery} />
              </div>

              <div className={s.mobileGallery}>
                {showcase.gallery.map((item) => (
                  <Image
                    key={item.path}
                    src={item.path || '/assets/images/stub.png'}
                    width={400}
                    height={400}
                    alt=""
                  />
                ))}
              </div>
            </>
          )}

          {false && (
            <>
              <Title className={s.title}>Хиты продаж</Title>

              <div className={s.sales}>
                <CardUnautorized1Favorite />

                <CardUnautorized1Favorite />

                <CardUnautorized1Favorite />

                <CardUnautorized1Favorite />

                <CardUnautorized1Favorite />
              </div>

              <Button preset="thirdly" className="uix-x-button-align-center">
                СМОТРЕТЬ ВСЕ ТОВАРЫ
              </Button>

              <Reviews />
            </>
          )}
        </div>

        <Basket showcase={showcase} />
      </div>
    </CommonGuestLayout>
  );
};
