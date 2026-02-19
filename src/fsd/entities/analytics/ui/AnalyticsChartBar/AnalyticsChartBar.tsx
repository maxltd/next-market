import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Title as ChartTitle,
  Legend,
  LinearScale,
  Tooltip
} from 'chart.js';
import { FC, useState } from 'react';
import { Bar } from 'react-chartjs-2';

import { AlertCircleIcon } from '@/fsd/shared/assets/icons/AlertCircleIcon';
import { Switch } from '@/fsd/shared/ui/Switch';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './AnalyticsChartBar.module.scss';

ChartJS.register(CategoryScale, LinearScale, BarElement, ChartTitle, Tooltip, Legend);

export const AnalyticsChartBar: FC = () => {
  const [switchOpen, setSwitchOpen] = useState(false);

  const [month, _] = useState<string | null>('3');

  const month3 = [
    {
      label: 'набор данных',
      data: ['', 25, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 1,
      categoryPercentage: 1.1,
      borderRadius: 2
    }
  ];

  const month3Daily = [
    {
      label: '1',
      data: ['', 25, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '2',
      data: ['', 30, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '3',
      data: ['', 25, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '4',
      data: ['', 25, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '5',
      data: ['', 25, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '6',
      data: ['', 25, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '7',
      data: ['', 25, 20, 30, 15, 22, 30, 45, 20, 30, 22, 39, 30, 20, 10, ''],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    }
  ];

  const month6 = [
    {
      label: 'набор данных',
      data: [
        '',
        32,
        44,
        39,
        44,
        40,
        35,
        27,
        42,
        38,
        41,
        35,
        38,
        33,
        35,
        39,
        28,
        33,
        20,
        22,
        31,
        15,
        36,
        43,
        20,
        31,
        25,
        32,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 1,
      categoryPercentage: 1.1,
      borderRadius: 2
    }
  ];

  const month6Daily = [
    {
      label: '1',
      data: [
        '',
        39,
        38,
        35,
        33,
        43,
        15,
        31,
        25,
        44,
        32,
        33,
        28,
        20,
        22,
        36,
        39,
        20,
        42,
        31,
        33,
        31,
        44,
        27,
        35,
        38,
        32,
        41,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '2',
      data: [
        '',
        33,
        39,
        31,
        43,
        38,
        28,
        36,
        32,
        20,
        33,
        25,
        15,
        41,
        31,
        38,
        35,
        33,
        27,
        44,
        35,
        44,
        20,
        39,
        32,
        22,
        31,
        42,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '3',
      data: [
        '',
        15,
        36,
        33,
        27,
        35,
        20,
        38,
        31,
        32,
        44,
        33,
        41,
        39,
        38,
        20,
        33,
        22,
        31,
        25,
        28,
        44,
        35,
        42,
        32,
        31,
        39,
        43,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '4',
      data: [
        '',
        28,
        31,
        20,
        38,
        44,
        22,
        36,
        33,
        43,
        32,
        31,
        25,
        33,
        35,
        39,
        20,
        31,
        15,
        33,
        42,
        35,
        39,
        38,
        44,
        27,
        32,
        41,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '5',
      data: [
        '',
        44,
        35,
        32,
        20,
        31,
        33,
        15,
        28,
        33,
        25,
        39,
        38,
        36,
        43,
        33,
        22,
        31,
        27,
        20,
        38,
        32,
        39,
        41,
        44,
        35,
        42,
        31,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '6',
      data: [
        '',
        38,
        20,
        32,
        36,
        33,
        35,
        27,
        43,
        39,
        31,
        41,
        38,
        33,
        15,
        44,
        44,
        25,
        35,
        22,
        20,
        31,
        28,
        33,
        39,
        42,
        32,
        31,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    },
    {
      label: '7',
      data: [
        '',
        35,
        36,
        44,
        39,
        15,
        38,
        28,
        20,
        41,
        32,
        43,
        27,
        25,
        33,
        35,
        44,
        20,
        33,
        42,
        22,
        31,
        38,
        31,
        33,
        39,
        32,
        44,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 0.1,
      categoryPercentage: 1,
      barPercentage: 0.9,
      borderRadius: 2
    }
  ];

  const month12 = [
    {
      label: 'набор данных',
      data: [
        '',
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

        21,

        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 1,
      categoryPercentage: 1,
      borderRadius: 2
    },
    {
      label: 'набор данных',
      data: [
        '',

        22,

        28,

        25,

        24,

        39,

        26,

        26,

        38,

        24,

        30,

        23,

        38,

        23,

        23,

        25,

        25,

        34,

        39,

        31,

        22,

        38,

        20,

        38,

        14,

        18,

        23,

        33,
        ''
      ],
      backgroundColor: '#6A8177',
      hoverBackgroundColor: '#42594F',
      borderColor: '#999999',
      borderWidth: 1,
      categoryPercentage: 1,
      borderRadius: 2
    }
  ];

  const options = {
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#999'
      }
    },
    responsive: true,
    scales: {
      x: {
        ticks: {
          color: '#666666',
          maxRotation: 0,
          padding: 10,
          align: 'end' as 'end'
        }
      },
      y: {
        beginAtZero: true,
        suggestedMax: 60,
        ticks: {
          color: '#666666',
          padding: 10,
          stepSize: 10,
          max: 50,
          callback: function (value: any): string {
            if (value === 60) {
              return 'руб';
            }
            return value + 'K';
          }
        }
      }
    }
  };

  const generateLabels = () => {
    switch (month) {
      case '3':
        return [
          '',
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
          '',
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
          '',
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

  const data = {
    labels: generateLabels(),
    datasets: generateDataForMonth(month, switchOpen)
  };

  return (
    <>
      <div className={s.table}>
        <div className={s.tableHeader}>
          <Title type="h5">Объем продаж</Title>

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
                <Title type="h5">Сумма заказов, руб</Title>

                <div className={s.info}>
                  <AlertCircleIcon />

                  <div className={s.popUp}>
                    <p>Конверсия от посетителей страницы вашего магазина в заказ</p>
                  </div>
                </div>
              </div>

              <Title type="h3">2 млн</Title>
            </div>

            <div className={s.card}>
              <div className={s.wrapperCard}>
                <Title type="h5">Количество заказов</Title>

                <div className={s.info}>
                  <AlertCircleIcon />

                  <div className={s.popUp}>
                    <p>Конверсия от посетителей страницы вашего магазина в заказ</p>
                  </div>
                </div>
              </div>

              <Title type="h3">6,2 %</Title>

              <p className={s.text}>название категории</p>
            </div>
          </div>

          <div className={s.bar}>
            <Bar data={data} options={options} />
          </div>
        </div>
      </div>
    </>
  );
};
