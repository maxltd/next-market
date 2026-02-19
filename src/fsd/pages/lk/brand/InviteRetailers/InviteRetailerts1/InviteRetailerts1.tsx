import Link from 'next/link';
import { FC, useMemo } from 'react';

import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { CheckboxRadioNew } from '@/fsd/shared/ui/CheckboxRadioNew';
import { IOption, SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { ReturnBackButton } from '../../components';
import { Invites, RightColumn } from '../components';
import { Steps } from '../components/Steps/Steps';

import s from './InviteRetailerts1.module.scss';

const items: IBrandRowItem[] = [
  {
    name: 'Пригласите розничных продавцов',
    isActive: true,
    href: '/lk/brand/referrals/invite-system'
  },
  { name: 'Приглашения', href: '/lk/brand/referrals' }
];

const showcasesEmpty: IShowcaseOwnedItem[] = [];

export const InviteRetailerts1: FC = () => {
  const { data: showcasesData } = useGetShowcasesQuery();

  const showcases = showcasesData ? showcasesData.data : showcasesEmpty;

  const showcasesOptions = useMemo(
    () => showcases.map<IOption>((s) => ({ label: s.shop_name || s.id, value: s.id })),
    [showcases]
  );

  return (
    <CommonBrandLayout>
      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand"
        linkText="Панель приборов"
        heading="Пригласите своих розничных продавцов на THE MONO"
      />

      <BrandRow items={items} />

      <div className={s.columns}>
        <div className={s.left}>
          <Invites activeItem={1} />

          <Steps step={1} />

          <div className={s.dialog}>
            <SelectUI
              textLabel="Выберите, для какой витрины ваши клиенты должны получать электронное письмо"
              classNameLabel={s.selectLabel}
              classNameControl={s.selectTwo}
              classNameOption={s.option}
              options={showcasesOptions}
              placeholder="Выберите витрину"
            />

            <div className={s.divider} />

            <Title type="h5">Клиент</Title>

            <div style={{ pointerEvents: 'none', opacity: 0.5 }}>
              <CheckboxRadioNew text="Поиск по существующим партнерам" className={s.radio} />
            </div>

            {/*<div className={s.wrapper}>*/}
            {/*  <Input className={s.inputSearch} placeholder="Поиск по названию компании" />*/}
            {/*  <Button className="uix-x-button-thirdly">ПОИСК</Button>*/}
            {/*</div>*/}

            <div style={{ pointerEvents: 'none', opacity: 0.5 }}>
              <CheckboxRadioNew
                text="Поиск по адресу электронной почты"
                className={s.newRadio}
                checked={true}
              />

              <CheckboxRadioNew text="Поиск по номеру НДС" className={s.newRadio} />
            </div>

            <Button
              element={Link}
              href="/lk/brand/referrals/step-2"
              className="uix-x-button-thirdly uix-x-button-size-m uix-x-button-margin-top-medium"
              // disabled
            >
              далее
            </Button>
          </div>
        </div>

        <RightColumn />
      </div>
    </CommonBrandLayout>
  );
};
