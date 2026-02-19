import Link from 'next/link';
import { FC, useMemo, useState } from 'react';

import { IShowcaseOwnedItem } from '@/fsd/entities/showcases/model/types';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { CheckIcon } from '@/fsd/shared/assets/icons/CheckIcon';
import { CheckboxRadioNew } from '@/fsd/shared/ui/CheckboxRadioNew';
import { IOption, SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Textarea } from '@/fsd/shared/ui/Textarea';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../../components/BrandRow';
import { ReturnBackButton } from '../../components';
import { Invites, RightColumn } from '../components';
import { Steps } from '../components/Steps/Steps';

import s from './InviteRetailersBySystem.module.scss';

const items: IBrandRowItem[] = [
  {
    name: 'Пригласите розничных продавцов',
    isActive: true,
    href: '/lk/brand/referrals/invite-system'
  },
  { name: 'Приглашения', href: '/lk/brand/referrals' }
];

const showcasesEmpty: IShowcaseOwnedItem[] = [];

export const InviteRetailersBySystem: FC = () => {
  const { data: showcasesData } = useGetShowcasesQuery();

  const showcases = showcasesData ? showcasesData.data : showcasesEmpty;

  const showcasesOptions = useMemo(
    () => showcases.map<IOption>((s) => ({ label: s.shop_name || s.id, value: s.id })),
    [showcases]
  );

  const [step, setStep] = useState(1);

  const checkAndSetStep = (clickedStep: number) => {
    if (clickedStep === 1) {
      setStep(1);
    }
    if (clickedStep === 2 && step >= 2) {
      setStep(2);
    }
    if (clickedStep === 3 && step >= 3) {
      setStep(3);
    }
  };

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

          <Steps step={step} changeStep={checkAndSetStep} />

          <div className={s.dialog}>
            {step === 1 ? (
              <>
                <SelectUI
                  textLabel="Выберите, для какой витрины ваши клиенты должны получать электронное письмо"
                  classNameLabel={s.selectLabel}
                  classNameControl={s.selectTwo}
                  classNameOption={s.option}
                  options={showcasesOptions}
                  placeholder="Выберите витрину"
                />

                <div className={s.divider} />

                <div style={{ pointerEvents: 'none', opacity: 0.5 }}>
                  <CheckboxRadioNew
                    text="Поиск по адресу электронной почты"
                    className={s.newRadio}
                    checked={true}
                  />

                  <CheckboxRadioNew text="Поиск по номеру НДС" className={s.newRadio} />
                </div>

                <Button
                  onClick={() => setStep(2)}
                  className="uix-x-button-thirdly uix-x-button-size-m uix-x-button-margin-top-medium"
                >
                  далее
                </Button>
              </>
            ) : (
              ''
            )}

            {step === 2 ? (
              <>
                <Textarea placeholder="Напишите сообщение" className={s.textarea} />

                <Button
                  className="uix-x-button-thirdly uix-x-button-size-m"
                  onClick={() => setStep(3)}
                >
                  Отправить
                </Button>
              </>
            ) : (
              ''
            )}

            {step === 3 ? (
              <>
                <CheckIcon className={s.checkicon} />

                <Title className={s.title}>Все сделано!</Title>

                <Text className={s.text}>
                  Вот тут какой-то текст который говорит что все очень прекрасно и замечательно и мы
                  надеемся что в ближайшее время у вас будет много продаж ваших продуктов
                </Text>

                <Button
                  element={Link}
                  href="brand/invite-retailers-link-list"
                  className={`uix-x-button-thirdly ${s.btn}`}
                >
                  посмотреть компании
                </Button>
              </>
            ) : (
              ''
            )}
          </div>
        </div>

        <RightColumn />
      </div>
    </CommonBrandLayout>
  );
};
