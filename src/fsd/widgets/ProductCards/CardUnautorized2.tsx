import Image from 'next/image';
import { FC, useState } from 'react';

import { KeyIcon } from '@/fsd/shared/assets/icons/KeyIcon';
import { MyBagIcon } from '@/fsd/shared/assets/icons/MyBagIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { RegistrationModal } from '@/fsd/pages/home/HomeGuestsDarkPage/modal/RegistrationModal';
import s from './CardUnautorized2.module.scss';

interface IProps {
  title?: string | null;
  imageUrl?: string | null;
  className?: string;
  href?: string;
  isBlured?: boolean;
}

export const CardUnautorized2: FC<IProps> = ({ className, title, imageUrl, isBlured }) => {
  const [isRegisterBuyerModalVisible, setIsRegisterBuyerModalVisible] = useState(false);

  return (
    <div className={`${s.product_card} ${isBlured ? s.blured : ''} ${className || ''}`}>
      <div className={s.imageWrapper} onClick={() => setIsRegisterBuyerModalVisible(true)}>
        <Image
          className={s.image}
          alt={title || ''}
          width={320}
          height={253}
          src={imageUrl || '/assets/images/stub.png'}
        />
      </div>

      <div className={s.product_card__rating__value}>{title}</div>

      <Text style="p5" className={s.product_card__msrp}>
        <MyBagIcon />
        MSRP: Рекомендуемая розничная цена
      </Text>

      <div className={s.product_card__badge}>
        <KeyIcon />

        <Text style="p5" className={s.product_card__badge_text}>
          Зарегистрируйтесь для просмотра оптовых цен
        </Text>
      </div>

      <RegistrationModal
        userType={EUserType.buyer}
        opened={isRegisterBuyerModalVisible}
        onClose={() => setIsRegisterBuyerModalVisible(false)}
      />
    </div>
  );
};
