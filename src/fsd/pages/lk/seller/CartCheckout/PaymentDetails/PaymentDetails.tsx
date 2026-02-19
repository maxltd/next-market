import clsx from 'clsx';
import { FC } from 'react';

import { AlertCircleFilledIcon } from '@/fsd/shared/assets/icons/AlertCircleFilledIcon';
import { COMPANY_REQUISITES } from '@/fsd/shared/configs/company';
import { Divider } from '@/fsd/shared/ui/Divider';
import { ModalComponent } from '@/fsd/shared/ui/Modal/ModalComponent';
import { Button } from '@/uix/components/buttons';
import { formatPriceSimple } from '@/uix/utils/formatters';

import s from './PaymentDetails.module.scss';

interface IProps {
  orderNumber: string;
  totalSum: number;
  className?: string;
  opened: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const PaymentDetails: FC<IProps> = ({
  orderNumber,
  totalSum,
  className,
  opened,
  onClose,
  onSubmit
}) => {
  return (
    <div className={clsx(s.wrapper, className)}>
      <ModalComponent title="Детали оплаты" opened={opened} onClose={onClose}>
        <p>
          Для завершения платежа выполните эти инструкции. Мы продублировали их на вашу электронную
          почту. Обработка платежа может занять до 3-х дней
        </p>

        <div className={s.table}>
          <div className={s.row}>
            <p>Статус оплаты</p>

            <p className={s.status}>Неоплаченный</p>
          </div>

          <div className={s.row}>
            <p>Номер заказа</p>

            <p>{orderNumber}</p>
          </div>

          <div className={s.row}>
            <p>Наименование организации (Получатель)</p>

            <p>{COMPANY_REQUISITES.company_name}</p>
          </div>

          <div className={s.row}>
            <p>ИНН</p>

            <p>{COMPANY_REQUISITES.inn}</p>
          </div>

          <div className={s.row}>
            <p>Номер счета</p>

            <p>{COMPANY_REQUISITES.account_number}</p>
          </div>

          <div className={s.row}>
            <p>Банк</p>

            <p>{COMPANY_REQUISITES.bank_name}</p>
          </div>

          <div className={s.row}>
            <p>БИК банка</p>

            <p>{COMPANY_REQUISITES.bank_bik}</p>
          </div>

          <div className={s.row}>
            <p>Корр.счет</p>

            <p>{COMPANY_REQUISITES.correspondent_account}</p>
          </div>

          <div className={clsx(s.row, s.result)}>
            <p>Сумма</p>

            <p>{formatPriceSimple(totalSum)} руб</p>
          </div>
        </div>

        <p className={s.attention}>
          <AlertCircleFilledIcon />
          Обязательно напишите указанный выше номер заказа в назначении платежа, иначе платеж не
          будет обработан.
        </p>

        <Divider />

        <Button className={s.button} preset="thirdly" onClick={onSubmit}>
          Платеж оправлен
        </Button>
      </ModalComponent>
    </div>
  );
};
