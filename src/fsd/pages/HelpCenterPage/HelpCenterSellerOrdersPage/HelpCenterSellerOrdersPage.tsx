import { FC } from 'react';

import { CommonHelpCenterLayout } from '@/fsd/widgets/layouts/CommonHelpCenterLayout';

import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { SearchIcon } from '@/fsd/shared/assets/icons/SearchIcon';

import s from './HelpCenterSellerOrdersPage.module.scss';

export const HelpCenterSellerOrdersPage: FC = () => (
  <CommonHelpCenterLayout>
    <div className={s.row}>
      <p className={s.title}>Справочный центр</p>

      <ChevronLeftIcon />

      <p className={s.title}>Для продавцов</p>

      <ChevronLeftIcon />

      <p className={`${s.title} ${s.titleLast}`}>Ваши заказы</p>
    </div>

    <div className={s.blogContent}>
      <div className={s.inputWrapper}>
        <SearchIcon className={s.inputIcon} />

        <input type="text" placeholder="Введите запрос" className={s.input} />
      </div>
    </div>

    <h1 className={s.mainTitle}>Ваши заказы</h1>

    <div className={s.box}>
      <p className={s.boxItem}>Как сообщить о повреждении или недостаче продукции?</p>

      <p className={s.boxItem}>Есть ли у вас отзывы о каталоге бренда или ценах?</p>

      <p className={s.boxItem}>Есть ли у вас отзывы о каталоге бренда или ценах?</p>

      <p className={s.boxItem}>Каковы пороги бесплатной доставки?</p>

      <p className={s.boxItem}>Могу ли я вернуть свою продукцию?</p>

      <p className={s.boxItem}>Вопрос?</p>

      <p className={s.boxItem}>Вопрос?</p>

      <p className={s.boxItem}>Вопрос?</p>

      <p className={s.boxItem}>Вопрос?</p>

      <p className={s.boxItem}>Вопрос?</p>
    </div>

    <div className={s.empty} />
  </CommonHelpCenterLayout>
);
