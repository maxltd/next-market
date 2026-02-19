import { StatusDepProd } from '@/fsd/shared/ui/Status';
import { Button } from '@/uix/components/buttons';
import { CaretDownFilledIcon } from '@/uix/icons/CaretDownFilledIcon';

import s from './MobileTable.module.scss';

interface IProps {
  state?: 'primary' | 'secondary';
  compnayName?: string;
  checkNumber?: string;
  orderNumber?: string;
  orderPrice?: number;
  paymentDate?: string;
  secondaryPrice?: number;
  //type TStatusDepProd
  currentStatus: 'notPublished1' | 'inProgress1' | 'reserveTwo' | 'published2' | 'error';
}

export const MobileTable = ({
  state = 'primary',
  compnayName,
  checkNumber,
  orderNumber,
  orderPrice,
  paymentDate,
  secondaryPrice,
  currentStatus
}: IProps) => (
  <div className={s.mobileTable}>
    <div className={s.item}>
      <h6>{state === 'primary' ? 'Номер заказа' : 'Номер выплаты'}</h6>

      <p>{orderNumber}</p>

      <StatusDepProd status={currentStatus} className={s.status} />

      <div className={s.columns}>
        {state !== 'primary' ? (
          <div className={s.special}>
            <h6>Компания</h6>

            <p>{compnayName}</p>
          </div>
        ) : null}

        <div>
          <h6>{state === 'primary' ? 'Номер счета' : 'Сумма, руб'}</h6>

          <p>{[checkNumber, secondaryPrice]}</p>
        </div>

        <div>
          <h6>{state === 'primary' ? 'Сумма, руб' : 'Дата платежа'}</h6>

          <p>{[orderPrice, paymentDate]}</p>
        </div>
      </div>

      <Button preset="secondarySm">
        Скачать <CaretDownFilledIcon />
      </Button>
    </div>
  </div>
);
