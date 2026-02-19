import { FC } from 'react';

import { CommonHelpCenterLayout } from '@/fsd/widgets/layouts/CommonHelpCenterLayout';

import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';

import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Input } from '@/fsd/shared/ui/Input';
import { RadioOld } from '@/fsd/shared/ui/RadioOld';
import { Textarea } from '@/fsd/shared/ui/Textarea';
import s from './HelpCenterQueryPage.module.scss';

export const HelpCenterQueryPage: FC = () => (
  <CommonHelpCenterLayout>
    <div className={s.row}>
      <p className={s.title}>Справочный центр</p>

      <ChevronLeftIcon />

      <p className={`${s.title} ${s.titleLast}`}>Отправить запрос</p>
    </div>

    <h1 className={s.mainTitle}>Отправить запрос</h1>

    <div className={s.box}>
      <div className={s.inputWrapper}>
        <Input className={s.input} label="Эл. почта" />
      </div>

      <p>Ваш профиль*</p>

      <div className={s.radios}>
        <RadioOld>Продавец</RadioOld>

        <RadioOld>Бренд</RadioOld>
      </div>

      <div className={s.inputWrapper}>
        <SelectUI
          textLabel="Тема обращения"
          options={[]}
          classNameControl={s.select}
          placeholder="Выберите вариант"
        />
      </div>

      <div className={s.inputWrapper}>
        <Input className={s.input} label="Название заказа" />
      </div>

      <div className={s.inputWrapper}>
        <Input className={s.input} label="Вопрос*" />
      </div>

      <div className={s.inputWrapper}>
        <Textarea className={s.textarea} label="Описание*" />
      </div>

      {/* <DropZone label="Вложения" /> */}
    </div>

    <div className={s.empty} />
  </CommonHelpCenterLayout>
);
