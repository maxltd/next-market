import Chart from 'chart.js/auto';
import { FC, useEffect, useRef } from 'react';

interface Iprops {
  label: string[];
  date: (string | number)[];
}

const ChartComponent: FC<Iprops> = ({ label, date }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'line', (string | number)[], string> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (canvas) {
      const ctx = canvas.getContext('2d');

      if (chartRef.current) {
        chartRef.current.destroy();
      }

      if (ctx) {
        chartRef.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: label,
            datasets: [
              {
                label: 'Data 1',
                borderColor: '#6A8177',
                borderWidth: 1,
                data: date,
                pointRadius: 0,
                pointHoverRadius: 5,
                hoverBackgroundColor: '#42594F',
                fill: true
              }
            ]
          },
          options: {
            interaction: {
              intersect: false
            },
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                backgroundColor: '#999'
              }
            },
            scales: {
              x: {
                offset: true,
                type: 'category',
                ticks: {
                  maxRotation: 0,
                  font: {
                    size: 11 // Размер шрифта
                  },
                  color: '#666666',
                  padding: 10,
                  align: 'start' as 'end'
                }
              },
              y: {
                beginAtZero: true,
                max: 125,
                ticks: {
                  stepSize: 25,
                  callback: function (value: any): string {
                    if (value === 125) {
                      return '?';
                    }
                    return value;
                  }
                }
              }
            }
          }
        });
      }
    }
  }, [date, label]);

  return <canvas ref={canvasRef} />;
};

export default ChartComponent;
