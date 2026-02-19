import Link from 'next/link';
import { FC } from 'react';

import { Button } from '@/uix/components/buttons';
import { TextField } from '@/uix/components/inputs/TextField';

import s from './BrandTable.module.scss';

const formData = {
  brandName: '',
  email: '',
  website: ''
};

export const BrandTable: FC = () => (
  <div className={s.brandTable}>
    <h6>Пригласить бренды</h6>

    <div className={s.table}>
      <div className={s.description}>
        Прглашайте бренды на THE MONO и получайте деньги за каждый бренд, подключившейся по вашей
        рекомендации. Узнайте больше о приглашениях брендов.
        <Link href="/#/"> Узнайте больше о рекомендациях брендов.</Link>
      </div>

      <form action="">
        <div className={s.inputСontainer}>
          <TextField
            preset="input"
            label="Имя бренда"
            placeholder="Название"
            onChange={(value) => {
              formData.brandName = `${value ?? ''}`;
            }}
          />
        </div>

        <div className={s.inputСontainer}>
          <TextField
            preset="input"
            label="Электронная почта "
            placeholder="Email"
            onChange={(value) => {
              formData.email = `${value ?? ''}`;
            }}
          />
        </div>

        <div className={s.inputСontainer}>
          <TextField
            preset="input"
            label="Сайт бренда"
            placeholder="https://"
            onChange={(value) => {
              formData.website = `${value ?? ''}`;
            }}
          />
        </div>

        <Button
          className="uix-x-button-thirdly"
          // disabled={
          // formData.brandName.length
          //? !!formData.brandName.length && !!formData.email.length && !!formData.website.length
          // false
          // : true
          // }
          disabled
        >
          ОТПРАВИТЬ ССЫЛКУ
        </Button>
      </form>
    </div>
  </div>
);
