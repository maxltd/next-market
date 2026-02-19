import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, Fragment } from 'react';

import { useGetShowcaseQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { SliderBrand } from '@/fsd/pages/BrandPages/About/SliderBrand/SliderBrand';
import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { BrandWelcomeScreen } from '@/fsd/widgets/BrandWelcomeScreen';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { getQueryStringParam } from '@/uix/utils/router';

import { BackgroundFooter } from '../ui/BackgroundFooter';

import s from './PreviewAboutPage.module.scss';

export const PreviewAboutPage: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid') ?? '0';

  const { data: showcaseData } = useGetShowcaseQuery(uid);

  const showcase = showcaseData ? showcaseData.data : null;
  const descriptionChunks =
    showcase && showcase.description ? showcase.description.trim().split('\n') : null;
  const descriptionChunksLength = descriptionChunks ? descriptionChunks.length : 0;

  return (
    <CommonGuestLayout>
      <div className={s.empty} />

      <p className={s.alert}>
        В настоящее время ваша витрина находится в стадии разработки. Покупатели не могут посещать
        ее или совершать покупки.
      </p>

      <div className={s.breadcrumbs}>
        <Link href="/" className={s.mainPage}>
          Главная
        </Link>

        <ChevronLeftIcon className={s.navigateIcon} />

        <span className={s.currentPage}>{showcase?.shop_name}</span>
      </div>

      <BrandWelcomeScreen showcase={showcase} />

      <BackgroundFooter />

      <div className={s.content}>
        <div className={s.descriptionHeadeing}>О БРЕНДЕ</div>

        {descriptionChunks && (
          <div className={s.description}>
            {descriptionChunks.map((chunk, index) => (
              <Fragment key={index}>
                {chunk}

                {index !== descriptionChunksLength - 1 && <br />}
              </Fragment>
            ))}
          </div>
        )}

        {!!showcase && !!showcase.gallery && !!showcase.gallery.length && (
          <div className={s.mainSlider}>
            <SliderBrand files={showcase.gallery} />
          </div>
        )}
      </div>
    </CommonGuestLayout>
  );
};
