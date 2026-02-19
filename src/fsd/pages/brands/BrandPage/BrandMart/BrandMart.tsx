import { useSession } from 'next-auth/react';
import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Button } from '@/uix/components/buttons';

import { CheckMark } from '../../../../shared/assets/icons/CheckMark';
import { RegistrationModal } from '../../../home/HomeGuestsDarkPage/modal/RegistrationModal';

import s from './BrandMart.module.scss';

interface IProps {
  showcase?: IShowcasePublic | null;
}

export const BrandMart: FC<IProps> = ({ showcase }) => {
  const { data: session } = useSession();

  const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);

  return (
    <section className={s.container}>
      {session ? (
        <>
          <Text className={s.text}>
            На данный момент витрина бренда находится <strong>на оформлении</strong>.

            <br />
            Мы сообщим вам, как только она станет доступна
          </Text>

          <div className={s.item}>
            <CheckMark />

            <Text>Низкие минимальные суммы заказа</Text>
          </div>

          <div className={s.item}>
            <CheckMark />

            <Text>Один счет при заказе нескольких брендов</Text>
          </div>

          <div className={s.item}>
            <CheckMark />

            <Text>Бесплатная доставка от 50 000 руб</Text>
          </div>

          <div className={s.item}>
            <CheckMark />

            <Text>Возможность отсрочки платежа</Text>
          </div>
        </>
      ) : (
        <>
          <Text className={s.text}>
            Зарегистрируйтесь на THE MONO и оформите заказ у {showcase?.shop_name || ''} и тысяч
            других уникальных брендов из России и СНГ.
          </Text>

          <div className={s.item}>
            <CheckMark />

            <Text>Низкие минимальные суммы заказа</Text>
          </div>

          <div className={s.item}>
            <CheckMark />

            <Text>Один счет при заказе нескольких брендов</Text>
          </div>

          <div className={s.item}>
            <CheckMark />

            <Text>Бесплатная доставка от 50 000 руб</Text>
          </div>

          <div className={s.item}>
            <CheckMark />

            <Text>Возможность отсрочки платежа</Text>
          </div>

          <Button className="uix-x-button-thirdly" onClick={() => setIsRegisterModalVisible(true)}>
            Зарегистрироваться
          </Button>

          <RegistrationModal
            userType={EUserType.buyer}
            onClose={() => setIsRegisterModalVisible(false)}
            opened={isRegisterModalVisible}
          />
        </>
      )}
    </section>
  );
};
