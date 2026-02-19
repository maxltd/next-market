import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { BuildingStoreIcon } from '@/fsd/shared/assets/icons/BuildingStoreIcon';
import { SearchIcon } from '@/fsd/shared/assets/icons/SearchIcon';
import { SupportIcon } from '@/fsd/shared/assets/icons/SupportIcon';
import { TheBrandIcon } from '@/fsd/shared/assets/icons/TheBrandIcon';
import { CommonHelpCenterLayout } from '@/fsd/widgets/layouts/CommonHelpCenterLayout';

import s from './HelpCenterBrandPage.module.scss';

export const HelpCenterBrandPage: FC = () => (
  <CommonHelpCenterLayout>
    <div className={s.row}>
      <div>
        <h1 className={s.title}>Как мы можем вам помочь?</h1>

        <p className={s.subtitle}>
          Мы здесь для того, чтобы поддержать наших розничных продавцов и бренды и обеспечить
          уникальный, первоклассный сервис для клиентов.
        </p>
      </div>

      <Image
        className={s.image}
        src="/assets/images/blog-image.jpg"
        alt="blog-image"
        width={340}
        height={340}
      />
    </div>

    <div className={s.blogContent}>
      <div className={s.inputWrapper}>
        <SearchIcon className={s.inputIcon} />

        <input type="text" placeholder="Введите запрос" className={s.input} />
      </div>

      <div className={s.sectionRow}>
        <Link href="/help-center/seller" className={s.item}>
          <BuildingStoreIcon />

          <h3>Продавцы</h3>

          <p>Познакомьтесь с нашей цифровой оптовой платформой</p>
        </Link>

        <Link href="/help-center/brand" className={s.item}>
          <TheBrandIcon />

          <h3>Бренды</h3>

          <p>Узнайте все о бэк-офисе MONO</p>
        </Link>

        <Link href="/help-center/#" className={s.item}>
          <SupportIcon />

          <h3>Поддержка</h3>

          <p>Наша команда поддержки клиентов всегда готова помочь</p>
        </Link>

        <div></div>
      </div>
    </div>

    <div className={s.empty} />
  </CommonHelpCenterLayout>
);
