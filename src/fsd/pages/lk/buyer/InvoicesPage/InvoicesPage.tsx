import { FC, useState } from 'react';

import { ButtonPaginationCountItem } from '@/fsd/shared/ui/ButtonPaginationCountItem/ButtonPaginationCountItem';
import { PaginationPagesDesktop } from '@/fsd/shared/ui/PaginationPagesDesktop/PaginationPagesDesktop';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';

import { IInvoiceMobileCard } from './types';
import { InvoiceMobileCard } from './ui/InvoiceMobileCard/InvoiceMobileCard';
import { InvoiceTable } from './ui/InvoiceTable/InvoiceTable';

import s from './InvoicesPage.module.scss';

const items: IInvoiceMobileCard[] = [
  //   {
  //     status: 'decline',
  //     date: '10-12-2023',
  //     price: 120000,
  //     orderNumber: 'C2621987L',
  //     scoreNumber: 'C2621987L',
  //     id: 1
  //   },
  //   {
  //     status: 'decline',
  //     date: '10-12-2023',
  //     price: 120000,
  //     orderNumber: 'C2621987L',
  //     scoreNumber: 'C2621987L',
  //     id: 2
  //   },
  //   {
  //     status: 'decline',
  //     date: '10-12-2023',
  //     price: 120000,
  //     orderNumber: 'C2621987L',
  //     scoreNumber: 'C2621987L',
  //     id: 3
  //   }
];

export const InvoicesPage: FC = () => {
  const [currentState, setCurrentState] = useState(0);

  return (
    <CommonBuyerLayout>
      <div className={s.content}>
        <h3 className={s.contentTitle}>Счета</h3>

        {!items.length ? <p>Вы еще не получили ни одного счета</p> : <p>Ваши последние счета</p>}
      </div>

      {!!items.length && (
        <>
          <div className={s.desktopContent}>
            <InvoiceTable items={items} />

            {false && (
              <div className={s.footer}>
                <PaginationPagesDesktop />

                <ButtonPaginationCountItem
                  buttonCurrentState={currentState}
                  on10Click={() => setCurrentState(0)}
                  on100Click={() => setCurrentState(1)}
                  on250Click={() => setCurrentState(2)}
                />
              </div>
            )}
          </div>

          <div className={s.mobileContent}>
            <InvoiceMobileCard items={items} />

            {false && (
              <div className={s.mobileFooter}>
                <PaginationPagesDesktop />

                <ButtonPaginationCountItem
                  buttonCurrentState={currentState}
                  on10Click={() => setCurrentState(0)}
                  on100Click={() => setCurrentState(1)}
                  on250Click={() => setCurrentState(2)}
                />
              </div>
            )}
          </div>
        </>
      )}
    </CommonBuyerLayout>
  );
};
