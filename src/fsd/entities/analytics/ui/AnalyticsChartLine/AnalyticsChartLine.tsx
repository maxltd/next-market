import {
  CategoryScale,
  Chart as ChartJS,
  Title as ChartTitle,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip
} from 'chart.js';
import { FC, useState } from 'react';

import { AlertCircleIcon } from '@/fsd/shared/assets/icons/AlertCircleIcon';
import { Switch } from '@/fsd/shared/ui/Switch';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import ChartComponent from './Line';

import s from './AnalyticsChartLine.module.scss';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ChartTitle,
  Tooltip,
  Filler,
  Legend
);

const month3 = [25, 77, 99, 99, 56, 88, 73, 25, 77, 99, 99, 56, 88, 73, 34, 88];

const month3Daily = [52, 77, 99, 99, 56, 88, 73, 25, 77, 99, 99, 56, 88, 73];

const month6 = [
  32, 44, 39, 44, 40, 35, 27, 42, 38, 41, 35, 38, 33, 35, 39, 28, 33, 20, 22, 31, 15, 36, 43, 20,
  31, 25, 32, 56, 74
];

const month6Daily = [
  39, 38, 35, 33, 43, 15, 31, 25, 44, 32, 33, 28, 20, 22, 36, 39, 20, 42, 31, 33, 31, 44, 27, 35,
  38, 32, 41, 56, 74
];

const month12 = [
  34,

  43,

  39,

  43,

  42,

  33,

  19,

  43,

  48,

  41,

  34,

  48,

  32,

  35,

  48,

  19,

  24,

  19,

  19,

  15,

  27,

  31,

  43,

  22,

  31,

  16,

  21, 45, 89
];

export const AnalyticsChartLine: FC = () => {
  const [switchOpen, setSwitchOpen] = useState(false);

  const [month, _] = useState<string | null>('3');

  const generateLabels = () => {
    switch (month) {
      case '3':
        return [
          '08.08',
          '15.08',
          '22.08',
          '29.08',
          '05.09',
          '12.09',
          '22.09',
          '26.09',
          '02.10',
          '09.10',
          '16.10',
          '23.10',
          '30.10',
          '06.11',
          '08.11'
        ];
      case '6':
        return [
          '08.08',
          '15.08',
          '22.08',
          '29.08',
          '05.09',
          '12.09',
          '19.09',
          '26.09',
          '02.10',
          '09.10',
          '16.10',
          '23.10',
          '30.10',
          '06.11',
          '13.11',
          '20.11',
          '27.11',
          '04.12',
          '11.12',
          '18.12',
          '25.12',
          '01.01',
          '08.01',
          '15.01',
          '22.01',
          '29.01',
          '05.02',
          '08.02'
        ];
      case '12':
        return [
          '08.08',
          '22.08',
          '05.09',
          '19.09',
          '02.10',
          '16.10',
          '30.10',
          '13.11',
          '27.11',
          '11.12',
          '25.12',
          '08.01',
          '22.01',
          '05.02',
          '19.02',
          '02.03',
          '16.03',
          '30.03',
          '14.04',
          '28.04',
          '12.05',
          '16.05',
          '30.05',
          '13.06',
          '27.06',
          '11.07',
          '25.07',
          '08.08'
        ];

      default:
        return [];
    }
  };

  const generateDataForMonth = (month: string | null, open: boolean) => {
    switch (month) {
      case '3':
        return open ? month3Daily : month3;

      case '6':
        return open ? month6Daily : month6;

      case '12':
        return month12;

      default:
        return [];
    }
  };

  return (
    <>
      <div className={s.table}>
        <div className={s.tableHeader}>
          <Title type="h5">Анализ траффика</Title>

          <div className={s.timeWrapper}>
            <p>8 Авг. 2022 — 8 Сен. 2023</p>

            <div>
              <p>Ежедневно</p>

              <Switch checked={switchOpen} onChange={() => setSwitchOpen(!switchOpen)} />
            </div>
          </div>
        </div>

        <div className={s.wrapper}>
          <div className={s.cardWrapper}>
            <div className={s.card}>
              <div className={s.wrapperCard}>
                <Title type="h5">Посетителей</Title>

                <div className={s.info}>
                  <AlertCircleIcon />

                  <div className={s.popUp}>
                    <p>Конверсия от посетителей страницы вашего магазина в заказ</p>
                  </div>
                </div>
              </div>

              <Title type="h3">736</Title>
            </div>

            <div className={s.card}>
              <div className={s.wrapperCard}>
                <Title type="h5">Конверсии в заказ</Title>

                <div className={s.info}>
                  <AlertCircleIcon />

                  <div className={s.popUp}>
                    <p>Конверсия от посетителей страницы вашего магазина в заказ</p>
                  </div>
                </div>
              </div>

              <Title type="h3">30,4 %</Title>

              <p className={s.text}>название категории</p>
            </div>
          </div>

          <div className={s.line}>
            <ChartComponent
              date={generateDataForMonth(month, switchOpen)}
              label={generateLabels()}
            />
          </div>
        </div>
      </div>
    </>
  );
};
