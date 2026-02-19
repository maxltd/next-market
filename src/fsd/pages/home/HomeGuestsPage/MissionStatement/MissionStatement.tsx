import Image from 'next/image';
import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { Button } from '@/uix/components/buttons';

import { RegistrationModal } from '../../HomeGuestsDarkPage/modal/RegistrationModal';

import s from './MissionStatement.module.scss';

export const MissionStatement: FC = () => {
  const [isRegisterBuyerModalVisible, setIsRegisterBuyerModalVisible] = useState(false);
  const [isRegisterBrandModalVisible, setIsRegisterBrandModalVisible] = useState(false);

  return (
    <section className={s.missionStatement}>
      <div className={s.missionContent}>
        <div className={s.sectionContent}>
          <h2 className={s.missionHeading}>
            Мы верим, что будущее розничной торговли — за локальными брендами
          </h2>

          <div className={s.textSection}>
            <p>
              Именно поэтому мы стремимся объединить независимые бренды, фабрики и розничных
              продавцов в одном месте.
            </p>

            <p>
              Наша платформа предоставляет простой и удобный способ для оптовых закупок, помогая
              малому бизнесу расти и процветать на глобальном рынке.
            </p>
          </div>

          <div className={s.missionForm}>
            <Button preset="thirdly" onClick={() => setIsRegisterBrandModalVisible(true)}>
              НАЧАТЬ ПРОДАВАТЬ НА THE MONO
            </Button>

            <Button preset="secondary" onClick={() => setIsRegisterBuyerModalVisible(true)}>
              ЗА ПОКУПКАМИ
            </Button>
          </div>
        </div>

        <div className={s.imageWrapper}>
          <Image
            src={`/assets/images/initialPage2/stable-diffusion-xl.png`}
            alt="fashion-woman"
            width={536}
            height={630}
          />
        </div>
      </div>

      <RegistrationModal
        userType={EUserType.buyer}
        opened={isRegisterBuyerModalVisible}
        onClose={() => setIsRegisterBuyerModalVisible(false)}
      />

      <RegistrationModal
        userType={EUserType.brand}
        opened={isRegisterBrandModalVisible}
        onClose={() => setIsRegisterBrandModalVisible(false)}
      />
    </section>
  );
};
