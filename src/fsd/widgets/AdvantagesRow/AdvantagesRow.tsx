import Image from 'next/image';
import { FC, useState } from 'react';

import { ArrowRightIcon } from '@/fsd/shared/assets/icons/ArrowRightIcon';
import { BASE_URL } from '@/fsd/shared/configs/domains';
import { ConditionsModal } from '@/fsd/shared/ui/Modal/ConditionsModal';
import { ConnectWithUsModal } from '@/fsd/shared/ui/Modal/ConnectWithUsModal';
import { HowItWorksModal } from '@/fsd/shared/ui/Modal/HowItWorksModal';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './AdvantagesRow.module.scss';

export const AdvantagesRow: FC = () => {
  const [isVisibleHowItWorksModal, setIsVisibleHowItWorksModal] = useState(false);
  const [isVisibleConditionsModal, setIsVisibleConditionsModal] = useState(false);
  const [isVisibleConnectWithUsModal, setIsVisibleConnectWithUsModal] = useState(false);

  return (
    <div className={s.row}>
      <div className={s.item} onClick={() => setIsVisibleHowItWorksModal(true)}>
        <Image
          src={`${BASE_URL}/assets/images/UserPage/icon1.png`}
          alt="icon-image"
          width={62}
          height={62}
        />

        <Title type="h6">Как работает THE MONO</Title>

        <span className={s.arrow}>
          <ArrowRightIcon />
        </span>
      </div>

      <HowItWorksModal
        opened={isVisibleHowItWorksModal}
        onClose={() => setIsVisibleHowItWorksModal(false)}
      />

      <div className={s.item} onClick={() => setIsVisibleConditionsModal(true)}>
        <Image
          src={`${BASE_URL}/assets/images/UserPage/icon2.png`}
          alt="icon-image"
          width={62}
          height={62}
        />

        <Title type="h6">Уменьшите риск для бизнеса</Title>

        <span className={s.arrow}>
          <ArrowRightIcon />
        </span>
      </div>

      <ConditionsModal
        opened={isVisibleConditionsModal}
        onClose={() => setIsVisibleConditionsModal(false)}
      />

      <div className={s.item} onClick={() => setIsVisibleConnectWithUsModal(true)}>
        <Image
          src={`${BASE_URL}/assets/images/UserPage/icon3.png`}
          alt="icon-image"
          width={62}
          height={62}
        />

        <Title type="h6">Мы всегда на связи</Title>

        <span className={s.arrow}>
          <ArrowRightIcon />
        </span>
      </div>

      <ConnectWithUsModal
        opened={isVisibleConnectWithUsModal}
        onClose={() => setIsVisibleConnectWithUsModal(false)}
      />
    </div>
  );
};
