import { FC } from 'react';

import { ReviewsEmptyOptions } from '@/fsd/__mocks__/ReviewsEmptyOptions';
import { Box } from '@/fsd/shared/ui/Box';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';

import { CompleteSteps, ReturnBackButton } from '../../components';

import s from './BrandReviewsEmptyPage.module.scss';

export const BrandReviewsEmptyPage: FC = () => (
  <CommonBrandLayout>
    <CompleteSteps withRow />

    <div className={s.heading}>
      <ReturnBackButton linkText="Главная" heading="Отзывы" href="/lk/brand" />

      <SelectUI
        classNameControl={s.select}
        classNameOption={s.option}
        classNameMenu={s.menu}
        classNameisSelectedOption={s.isSelectedOption}
        options={ReviewsEmptyOptions}
        placeholder="Выберите компанию"
      />
    </div>

    <Box className={s.box}>
      <h5 className={s.title}>Нет отзывов</h5>

      <p className={s.text}>Вы еще не получили ни одного отзыва.</p>
    </Box>
  </CommonBrandLayout>
);
