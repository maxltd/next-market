'use client';

import Link from 'next/link';
import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';
import { LogoIcon } from '../Header/icons/LogoIcon';

import s from './HeaderBrandChecking.module.scss';

export const HeaderBrandChecking: FC = () => (
  <main className={s.main}>
    <div className={s.logo}>
      <Link href="/">
        <LogoIcon />
      </Link>
    </div>

    <div className={s.content}>
      <div className={s.transparent}>
        <div className={s.item}>
          <div>
            <Title type="h6">Данил Оллен</Title>

            <Text style="p5">ООО &quot;ЯР. МАРКА&quot;</Text>
          </div>

          <ArrowDownIcon />

          <div className={s.subitem}>
            <Text>Поддержка</Text>

            <Text>Выйти</Text>
          </div>
        </div>
      </div>
    </div>
  </main>
);
