import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { useGetProductsOfShowcaseQuery } from '@/fsd/entities/products/store/products-public';
import { useGetShowcaseQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { CheckMark } from '@/fsd/shared/assets/icons/CheckMark';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { BackButtonWithIcon } from '@/fsd/widgets/BackButtonWithIcon';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';

import { SliderBrand } from '../../BrandPages/About';
import { HeadBrand } from '../../BrandPages/components/HeadBrand/HeadBrand';
import { RegistrationModal } from '../../home/HomeGuestsDarkPage/modal/RegistrationModal';
import { BrandMart } from './BrandMart/BrandMart';
import { BrandSelection } from './BrandSelection/BrandSelection';

import Image from 'next/image';
import s from './BrandPage.module.scss';

export const BrandPage: FC = () => {
  const router = useRouter();
  const { data: session } = useSession();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: showcaseData } = useGetShowcaseQuery(uid || '', { skip: !uid });
  const { data: productsData } = useGetProductsOfShowcaseQuery(uid || '', { skip: !uid });

  const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);

  const showcase = showcaseData?.data.showcase ?? null;
  const brandCategories = showcaseData?.data.categories ?? [];

  return (
    <CommonGuestLayout>
      <section className={s.mainSection}>
        <BackButtonWithIcon>
          {showcase && (
            <Link className={s.link} href={showcase.id}>
              {showcase.shop_name}
            </Link>
          )}
        </BackButtonWithIcon>

        {showcaseData && showcase && (
          <div className={s.headBrand}>
            <HeadBrand
              hasFooter={false}
              showcase={showcase}
              brandAccount={showcaseData.data.brandAccount}
            />
          </div>
        )}

        <div className={s.contentWrapper}>
          <BrandMart showcase={showcase} />

          <div className={s.mainCol}>
            {showcase && productsData && (
              <BrandSelection
                products={productsData.data}
                showcase={showcase}
                brandCategories={brandCategories}
              />
            )}
          </div>
        </div>
      </section>

      {!!showcase && !!showcase.gallery && !!showcase.gallery.length && (
        <>
          <div className={s.mainSlider}>
            <SliderBrand files={showcase.gallery} />
          </div>

          <div className={s.mobileSlider}>
            {showcase.gallery.map((item) => (
              <Image key={item.id} src={item.path} width={280} height={280} alt="" />
            ))}
          </div>
        </>
      )}

      {showcase && showcase.short_brand_description && (
        <section className={s.infoSection}>
          <Title className={s.brandInfoTitle}>О БРЕНДЕ</Title>

          <Text style="p2" className={s.brandInfoText}>
            {showcase.short_brand_description}
          </Text>
        </section>
      )}

      {!session && (
        <section className={s.featureSection}>
          <Title className={s.featureTitle}>Начните покупки уже сегодня!</Title>

          <div className={s.featureList}>
            <div className={s.featureItem}>
              <CheckMark />

              <Text>Низкие минимальные суммы заказа</Text>
            </div>

            <div className={s.featureItem}>
              <CheckMark />

              <Text>Один счет при заказе нескольких брендов</Text>
            </div>

            <div className={s.featureItem}>
              <CheckMark />

              <Text>Бесплатная доставка от 50 000 руб</Text>
            </div>

            <div className={s.featureItem}>
              <CheckMark />

              <Text>Возможность отсрочки платежа</Text>
            </div>
          </div>

          <Button preset="thirdly" onClick={() => setIsRegisterModalVisible(true)}>
            НАЧАТЬ ПОКУПКИ
          </Button>

          <RegistrationModal
            userType={EUserType.buyer}
            opened={isRegisterModalVisible}
            onClose={() => setIsRegisterModalVisible(false)}
          />
        </section>
      )}
    </CommonGuestLayout>
  );
};
