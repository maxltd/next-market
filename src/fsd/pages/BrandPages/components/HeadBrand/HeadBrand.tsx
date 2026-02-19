import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { IBrandAccountPublic } from '@/fsd/entities/brands/model/types';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { RegistrationModal } from '@/fsd/pages/home/HomeGuestsDarkPage/modal/RegistrationModal';
import { VkIcon } from '@/fsd/shared/assets/icons/VkIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import { BankCardIcon } from '../../BrandAuthorizedUser/icons/BankCardIcon';
import { DeliveryIcon } from '../../BrandAuthorizedUser/icons/DeliveryIcon';
import { StarBarIcon } from '../../BrandAuthorizedUser/icons/StarBarIcon';

import s from './HeadBrand.module.scss';

interface IProps {
  className?: string;
  hasFooter?: boolean;
  formBtn?: boolean;
  vkLogo?: boolean;
  showcase: IShowcasePublic;
  brandAccount: IBrandAccountPublic;
}

export const HeadBrand: FC<IProps> = ({
  className,
  hasFooter = true,
  formBtn = true,
  showcase,
  brandAccount
}) => {
  const { data: session } = useSession();
  const router = useRouter();

  const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);

  return (
    <section className={`${s.section} ${className}`}>
      {false && (
        <div className={s.icon}>
          <VkIcon />

          <Text>45</Text>
        </div>
      )}

      <div
        className={s.brandInfo}
        style={showcase.banner_file ? { backgroundImage: `url(${showcase.banner_file.path})` } : {}}
      >
        <div className={s.brandDetails}>
          <div
            className={s.brandImage}
            style={showcase.logo_file ? { backgroundImage: `url(${showcase.logo_file.path})` } : {}}
          />

          <div className={s.brandText}>
            <Title type="h3" className={s.title}>
              {showcase.shop_name}
            </Title>

            {false && (
              <div className={s.brandRating}>
                <StarBarIcon />

                <Text className={s.text}>4.9</Text>
              </div>
            )}

            <Text className={s.text} style="p2">
              {brandAccount.city}
            </Text>
          </div>
        </div>

        {formBtn && (
          <div className={s.brandButtons}>
            {/* <Button preset="thirdly">ПОДПИСАТЬСЯ</Button> */}

            {false && (
              <Button preset="primarySolid" onClick={() => setIsRegisterModalVisible(true)}>
                СВЯЗАТЬСЯ
              </Button>
            )}
          </div>
        )}
      </div>

      {!session && (
        <RegistrationModal
          userType={EUserType.buyer}
          onClose={() => setIsRegisterModalVisible(false)}
          opened={isRegisterModalVisible}
        />
      )}

      <Title type="h3" className={s.titleMobile}>
        {showcase.shop_name}
      </Title>

      <Text className={s.textMobile} style="p2">
        {brandAccount.city}
      </Text>

      {!!hasFooter && (
        <div className={s.deliverySection}>
          <div className={s.items}>
            <div className={s.item}>
              <DeliveryIcon />

              <Text>
                Доставка напрямую от бренда{' '}

                {brandAccount.delivery_dispatch_time
                  ? `(± ${brandAccount.delivery_dispatch_time} дня)`
                  : ''}
              </Text>
            </div>

            <div className={s.item}>
              <BankCardIcon />

              {/* <Text>Минимальная сумма заказа ***руб</Text> */}
              <Text>Нет минимальной суммы заказа</Text>
            </div>
          </div>

          <div className={s.links}>
            <Link
              className={`${s.catalog} ${router.pathname === '/brands/[uid]' && s.active}`}
              href={`/brands/${showcase.id}`}
            >
              каталог
            </Link>

            <Link
              className={`${s.brand} ${router.pathname === '/brands/[uid]/about' && s.active}`}
              href={`/brands/${showcase.id}/about`}
            >
              О бренде
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};
