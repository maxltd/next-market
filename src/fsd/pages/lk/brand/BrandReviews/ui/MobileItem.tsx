import Image from 'next/image';
import { FC, useState } from 'react';

import { StarFullfieldIcon } from '@/fsd/shared/assets/icons/StarFullfieldIcon';
import { StarHalfFilledIcon } from '@/fsd/shared/assets/icons/StarHalfFilledIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { ResponseModal } from '@/fsd/shared/ui/Modal/ResponseModal/ResponseModal';
import { Button } from '@/uix/components/buttons';

import s from './MobileItem.module.scss';

interface Iprops {
  date: string;
  client: string;
  grade: string;
  reviewText: string;
}

export const MobileItem: FC<Iprops> = ({ date, client, grade, reviewText }) => {
  const [isResponseModalVisible, setIsResponseModalVisible] = useState(false);

  return (
    <div className={s.table}>
      <div className={s.row}>
        <h5>{date}</h5>

        <Checkbox size="sm" />
      </div>

      <div className={s.row}>
        <h5>{client}</h5>

        <div className={s.icons}>
          <p>{grade}</p>

          <StarFullfieldIcon />

          <StarFullfieldIcon />

          <StarFullfieldIcon />

          <StarFullfieldIcon />

          <StarHalfFilledIcon />
        </div>
      </div>

      <div className={s.row}>
        <p>{reviewText}</p>
      </div>

      <div className={s.boxImages}>
        <div className={s.imagesFlex}>
          <Image
            className={s.image}
            src={'/assets/images/Reviews/banka.png'}
            alt="item-image"
            width={36}
            height={36}
          />

          <Image
            className={s.image}
            src={'/assets/images/Reviews/banka-2.png'}
            alt="item-image"
            width={36}
            height={36}
          />

          <Image
            className={s.image}
            src={'/assets/images/Reviews/temp.png'}
            alt="item-image"
            width={36}
            height={36}
          />

          <div className={s.image}>
            <p>+6</p>

            <p>еще</p>
          </div>
        </div>

        <Button
          preset="secondary"
          className="uix-x-button-size-m"
          onClick={() => setIsResponseModalVisible(true)}
        >
          ОТВЕТИТЬ
        </Button>
      </div>

      <ResponseModal
        opened={isResponseModalVisible}
        onClose={() => setIsResponseModalVisible(false)}
      />
    </div>
  );
};
