import clsx from 'clsx';
import { FC, MouseEvent, useCallback, useRef } from 'react';

import { EOrderStatus } from '@/fsd/entities/orders/model/order';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { ExclamationMark } from '@/fsd/shared/assets/icons/ExclamationMark';
import { COMPANY_REQUISITES } from '@/fsd/shared/configs/company';
import { Button } from '@/uix/components/buttons';
import { formatPriceSimple } from '@/uix/utils/formatters';

import { StatusesOrderBrand } from '../../Status';

import s from './PaymentDetailsModal.module.scss';

interface IProps {
  opened?: boolean;
  status?: EOrderStatus | null;
  orderNuber: string;
  price: number;
  onClose: () => void;
}

export const PaymentDetailsModal: FC<IProps> = ({ opened, onClose, status, orderNuber, price }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  return (
    <div
      onClick={handelModalverlayClick}
      ref={modalRef}
      className={`${s.overlay} ${opened ? s.modalVisible : ''}`}
    >
      <section className={s.container}>
        <div className={s.header}>
          <h3 className={s.title}>Детали оплаты</h3>

          <CloseIcon onClick={onClose} />
        </div>

        <p className={s.description}>
          Следуйте приведенным ниже инструкциям, чтобы завершить платеж. Эти инструкции также были
          отправлены на вашу электронную почту. Обработка платежа может занять до 3-х рабочих дней
        </p>

        <div className={s.tabelOrder}>
          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>Статус оплаты</p>

            {status && <StatusesOrderBrand status={status} />}
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>Номер заказа</p>

            <p className={s.tabelItem}>{orderNuber}</p>
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>Наименование организации (Получатель)</p>

            <p className={s.tabelItem}>{COMPANY_REQUISITES.company_name}</p>
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>ИНН</p>

            <p className={s.tabelItem}>{COMPANY_REQUISITES.inn}</p>
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>Номер счета</p>

            <p className={s.tabelItem}>{COMPANY_REQUISITES.account_number}</p>
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>Банк</p>

            <p className={s.tabelItem}>{COMPANY_REQUISITES.bank_name}</p>
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>БИК банка</p>

            <p className={s.tabelItem}>{COMPANY_REQUISITES.bank_bik}</p>
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={s.tabelItem}>Корр.счет</p>

            <p className={s.tabelItem}>{COMPANY_REQUISITES.correspondent_account}</p>
          </div>

          <div className={s.tabelOrder_columns}>
            <p className={clsx(s.tabelItem, s.sum)}>Сумма</p>

            <p className={clsx(s.tabelItem, s.sum)}>{formatPriceSimple(price)} RUB</p>
          </div>
        </div>

        <p className={s.warningText}>
          <ExclamationMark />
          Обязатеьно укажите указанный выше ссылочный номер при совершении платежа, иначе платеж не
          будет обработан
        </p>

        <Button
          preset="thirdly"
          onClick={onClose}
          disabled={status !== EOrderStatus.AWAITING_PAYMENT}
        >
          Платеж отправлен
        </Button>
      </section>
    </div>
  );
};
