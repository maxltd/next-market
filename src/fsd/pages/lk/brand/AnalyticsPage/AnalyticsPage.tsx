import { FC } from 'react';

import { AnalyticsChartBar } from '@/fsd/entities/analytics/ui/AnalyticsChartBar';
import { AlertCircleIcon } from '@/fsd/shared/assets/icons/AlertCircleIcon';
import { IOption, SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { StarFilledIcon } from '@/uix/icons/StarFilledIcon';

import { CompleteSteps } from '../components';

import { AnalyticsChartLine } from '@/fsd/entities/analytics/ui/AnalyticsChartLine';
import s from './AnalyticsPage.module.scss';

const opt: IOption[] = [
  { label: 'Последние 3 мес.', value: '3' },
  { label: 'Последние 6 мес.', value: '6' },
  { label: 'Последние 12 мес.', value: '12' }
];

const objArr = [
  /*1, 2*/
];

export const AnalyticsPage: FC = () => (
  <CommonBrandLayout>
    <CompleteSteps withRow />

    <div className={s.headerContent}>
      <div className={s.header}>
        <Title type="h3">Аналитика</Title>

        <p className={s.description}>Показатели вашей деятельности на The Mono</p>
      </div>

      {false && (
        <SelectUI
          placeholder="Последние 3 мес."
          classNameControl={s.classNameControl}
          options={opt}
        />
      )}
    </div>

    {!Boolean(objArr.length) ? (
      <div className={s.tableOne}>
        <div className={s.boxOne}>
          <p>
            В настоящее время на вашей витрине недостаточно данных для отображения аналитики.
            Пожалуйста, вернитесь после того, как вы получили свои первые заказы.
          </p>
        </div>
      </div>
    ) : (
      <div className={s.table}>
        <div className={s.tableHeader}>
          <div>
            <Title type="h5">Основные показатели</Title>

            <p className={s.text}>
              Ваш рейтинг определяется коэффициентом конверсии вашего магазина, коэффициентом продаж
              и средним рейтингом по отзывам.
            </p>
          </div>

          <p>8 Авг. 2022 — 8 Сен. 2023</p>
        </div>

        <div className={s.cardWrapper}>
          <div className={s.simpleCard}>
            <p className={s.text}>
              Сумма заказов, руб <AlertCircleIcon />
            </p>

            <p className={s.popUp}>Конверсия от посетителей страницы вашего магазина в заказ</p>

            <h3>2 млн</h3>
          </div>

          <div className={s.simpleCard}>
            <p className={s.text}>
              Конверсия в заказ <AlertCircleIcon />
            </p>

            <p className={s.popUp}>Конверсия от посетителей страницы вашего магазина в заказ</p>

            <h3>6,2 %</h3>

            <p className={s.subtext}>название категории</p>
          </div>

          <div className={s.simpleCard}>
            <p className={s.text}>
              Процент возврата <AlertCircleIcon />
            </p>

            <p className={s.popUp}>Конверсия от посетителей страницы вашего магазина в заказ</p>

            <h3>100 %</h3>

            <p className={s.subtext}>название категории</p>
          </div>

          <div className={s.simpleCard}>
            <p className={s.text}>
              Общий рейтинг <AlertCircleIcon />
            </p>

            <p className={s.popUp}>Конверсия от посетителей страницы вашего магазина в заказ</p>

            <h3>
              5.0 <StarFilledIcon />
            </h3>
          </div>
        </div>
      </div>
    )}

    {false && (
      <>
        <AnalyticsChartBar />

        <AnalyticsChartLine />
      </>
    )}
  </CommonBrandLayout>
);
