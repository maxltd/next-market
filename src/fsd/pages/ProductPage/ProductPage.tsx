import { FC } from 'react';

import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';

import { ProductShowcaseDetails } from './components/ProductShowcaseDetails/ProductShowcaseDetails';
import { RecentlyViewedProducts } from './components/RecentlyViewedProducts/RecentlyViewedProducts';
import { SectionOfRecently } from './components/SectionOfRecently';
import { SimilarProducts } from './components/SimilarProducts/SimilarProducts';
import { InfoProductSection } from './components/lib/InfoProductSection/InfoProductSection';

// eslint-disable-next-line import/no-unused-modules
export const ProductPage: FC = () => {
  const showcase: IShowcasePublic | null = null;

  return (
    <CommonGuestLayout>
      <InfoProductSection />

      {showcase && <ProductShowcaseDetails showcase={showcase} />}

      <SimilarProducts />

      <SectionOfRecently />

      <RecentlyViewedProducts />
    </CommonGuestLayout>
  );
};
