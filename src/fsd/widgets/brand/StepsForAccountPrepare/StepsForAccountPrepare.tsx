import { FC } from 'react';

import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { TestimonialStep } from '@/uix/components/testimonials';
import {
  BrowserOutlineIcon,
  BuildingStoreOutlineIcon,
  CloudDownloadOutlineIcon,
  FileCertificateOutlineIcon,
  ReceiptOutlineIcon,
  TruckDeliveryOutlineIcon
} from '@/uix/icons';

import s from './StepsForAccountPrepare.module.scss';

interface IProps {
  layout?: 'small' | 'big';
  className?: string;
}

export const StepsForAccountPrepare: FC<IProps> = ({ layout = 'small', className }) => {
  const { accountBrand } = useCurrentAccount();

  const isBig = layout === 'big';
  const preset = isBig ? 'bigSteps' : 'smallSteps';

  return (
    <section className={`${s.outer} ${s[`layout-${layout}`]} ${className || ''}`}>
      <TestimonialStep
        preset={preset}
        description="Подпишите договор"
        href="/lk/brand/contract"
        icon={FileCertificateOutlineIcon}
        active={accountBrand?.is_register_finished || false}
        disabled
      />

      <TestimonialStep
        preset={preset}
        description="Добавьте товары"
        href="/lk/brand/products"
        icon={CloudDownloadOutlineIcon}
        active={accountBrand?.is_products_added || false}
      />

      <TestimonialStep
        preset={preset}
        description="Оформите витрину"
        href="/lk/brand/showcases"
        icon={BuildingStoreOutlineIcon}
        active={accountBrand?.is_showcase_ready || false}
      />

      <TestimonialStep
        preset={preset}
        description="Информация о доставке"
        href="/lk/brand/delivery"
        icon={TruckDeliveryOutlineIcon}
        active={accountBrand?.is_delivery_information_exists || false}
      />

      <TestimonialStep
        preset={preset}
        description="Опубликуйте витрину"
        href="/lk/brand/showcases"
        icon={BrowserOutlineIcon}
        active={accountBrand?.is_showcase_published || false}
      />

      <TestimonialStep
        preset={preset}
        description="Добавьте реквизиты"
        href="/lk/brand/accounts"
        icon={ReceiptOutlineIcon}
        active={accountBrand?.is_bank_details_added || false}
      />
    </section>
  );
};
