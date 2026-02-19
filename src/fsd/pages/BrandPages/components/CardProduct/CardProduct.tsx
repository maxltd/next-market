import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC } from 'react';

import { ArchiveIcon } from '@/fsd/shared/assets/icons/ArchiveIcon';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import { HeartIcon } from '../../BrandAuthorizedUser/icons/HeartIcon';

import Image from 'next/image';
import s from './CardProduct.module.scss';

interface IProps {
  id: string | number;
  image: string | null;
  title: string | null;
  unitPrice: number | null;
  retailPrice: number | null;
}

export const CardProduct: FC<IProps> = ({ id, image, title, unitPrice, retailPrice }) => {
  const router = useRouter();

  return (
    <Link href={`${router.asPath}/products/${id}`}>
      <div className={s.card}>
        {/* <div className={s.image} style={image ? { backgroundImage: `url(${image})` } : {}} /> */}

        <Image
          className={s.image}
          src={image || '/assets/images/stub.png'}
          width={240}
          height={115}
          alt=""
        />

        {false && <HeartIcon className={s.hearth} />}

        <Title className={s.title} type="h6">
          {title}
        </Title>

        <Title type="h5" className={s.unitPrice}>
          {unitPrice} руб.
        </Title>

        {false && (
          <div className={s.box}>
            <ArchiveIcon className={s.arcive} />

            <Text style="p5">Кол-во в коробке (не у всех категорий)</Text>
          </div>
        )}

        {!!retailPrice && (
          <>
            <Text style="p5">Рекомендуемая производителем розничная цена:</Text>

            <Title type="h6">{retailPrice} руб</Title>
          </>
        )}
      </div>
    </Link>
  );
};
