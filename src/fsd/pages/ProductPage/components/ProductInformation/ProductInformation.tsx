import { FC, useState } from 'react';

import { ProductPublicClass } from '@/fsd/entities/products/model/product-public.class';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { BrandNameErrorModal } from '@/fsd/shared/ui/Modal/BrandNameErrorModal';

import { Info } from './Info';
import { ProductCharacteristics } from './ProductCharacteristics';
import { Reviews } from './Reviews';

import s from './ProductInformation.module.scss';

interface IProps {
  product: ProductPublicClass;
  showcase: IShowcasePublic;
  isDemoMode?: boolean;
}

export const ProductInformation: FC<IProps> = ({ product, showcase, isDemoMode }) => {
  const [isBrandNameErrorModalVisible, setIsBrandNameErrorModalVisible] = useState(false);

  return (
    <div className={s.section}>
      <Info
        description={product.description || ''}
        showcase={showcase}
        isBrandNameErrorModalVisible={isBrandNameErrorModalVisible}
        setIsBrandNameErrorModalVisible={setIsBrandNameErrorModalVisible}
      />

      <ProductCharacteristics product={product} />

      {!isDemoMode && false && <Reviews />}

      <BrandNameErrorModal
        opened={isBrandNameErrorModalVisible}
        showcase={showcase}
        onClose={() => setIsBrandNameErrorModalVisible(!isBrandNameErrorModalVisible)}
      />
    </div>
  );
};
