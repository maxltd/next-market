import { FC } from 'react';

import { ORDER_STATUS_LABELS } from '@/fsd/entities/orders/constants/order';
import { EOrderStatus } from '@/fsd/entities/orders/model/order';

import s from './Status.module.scss';

const orderStatusesClasses: Record<EOrderStatus, string> = {
  [EOrderStatus.CREATED]: '',
  [EOrderStatus.CANCELED]: s.decline,
  [EOrderStatus.AWAITING_CONFIRMATION]: s.awaitAgreement,
  [EOrderStatus.CONFIRMED]: s.accepted,
  [EOrderStatus.AWAITING_PAYMENT]: s.awaitPayment1,
  [EOrderStatus.PAYMENT_PROCESSED]: s.awaitPayment1,
  [EOrderStatus.PAID]: s.paid,
  [EOrderStatus.ON_ASSEMBLY]: s.onAssembly,
  [EOrderStatus.DELIVERING]: s.delivering,
  [EOrderStatus.DELIVERED]: s.delivered,
  [EOrderStatus.RETURN]: s.return
};

export type TStatusDepositoryProduct = {
  status: 'published' | 'notPublished' | 'error' | 'reserve';
  className?: string;
};

export const StatusDepositoryProduct: FC<TStatusDepositoryProduct> = ({
  status,
  className = ''
}) => {
  const statusText = {
    published: 'Опубликован',
    reserve: 'Резерв',
    notPublished: 'Не опубликован',
    error: 'Ошибка'
  };

  const classes = {
    published: s.published,
    notPublished: s.notPublished,
    error: s.error,
    reserve: s.reserve
  };

  const text = statusText[status];

  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusDepProd = {
  status: 'notPublished1' | 'inProgress1' | 'reserveTwo' | 'published2' | 'error';
  className?: string;
};

export const StatusDepProd: FC<TStatusDepProd> = ({ status, className = '' }) => {
  const statusText = {
    notPublished1: 'Не опубликован',
    inProgress1: 'В обработке',
    reserveTwo: 'Резерв',
    published2: 'Опубликован',
    error: 'Есть ошибка'
  };

  const classes = {
    notPublished1: s.notPublished1,
    inProgress1: s.inProgress1,
    reserveTwo: s.reserveTwo,
    published2: s.published2,
    error: s.error
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusDepositoryBrand = {
  status: 'main1' | 'optional';
  className?: string;
};

export const StatusDepositoryBrand: FC<TStatusDepositoryBrand> = ({ status, className = '' }) => {
  const statusText = {
    main1: 'Основной',
    optional: 'Дополнительный'
  };

  const classes = {
    main1: s.main1,
    optional: s.optional
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusInvoicing = {
  status: 'invoice';
  className?: string;
};

export const StatusInvoicing: FC<TStatusInvoicing> = ({ status, className = '' }) => {
  const statusText = {
    invoice: 'Выставление счетов'
  };

  const classes = {
    invoice: s.invoice
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusShowcaseBrand = {
  status: 'published3' | 'notPublished2';
  className?: string;
};

export const StatusShowcaseBrand: FC<TStatusShowcaseBrand> = ({ status, className = '' }) => {
  const statusText = {
    published3: 'Опубликовано',
    notPublished2: 'Не опубликовано'
  };

  const classes = {
    published3: s.published3,
    notPublished2: s.notPublished2
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusOrderBrand = {
  status: 'marketplace' | 'createByBrand';
  className?: string;
};

export const StatusOrderBrand: FC<TStatusOrderBrand> = ({ status, className = '' }) => {
  const statusText = {
    marketplace: 'Маркетплейс',
    createByBrand: 'Создан брендом'
  };

  const classes = {
    marketplace: s.marketplace,
    createByBrand: s.createByBrand
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusBankAccountBrand = {
  status: 'verification' | 'main' | 'optional1';
  className?: string;
};

export const StatusBankAccountBrand: FC<TStatusBankAccountBrand> = ({ status, className = '' }) => {
  const statusText = {
    verification: 'На проверке',
    main: 'Основной',
    optional1: 'Дополнительный'
  };

  const classes = {
    verification: s.verification,
    main: s.main,
    optional1: s.optional1
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusBills = {
  status: EOrderStatus;
  className?: string;
};

export const StatusBills: FC<TStatusBills> = ({ status, className = '' }) => (
  <p className={`${orderStatusesClasses[status]} ${s.status} ${className}`}>
    {ORDER_STATUS_LABELS[status]}
  </p>
);

export type StatusDiscount = {
  status: 'active' | 'stop' | 'nonActive';
  className?: string;
};

export const StatusDiscount: FC<StatusDiscount> = ({ status, className = '' }) => {
  const statusText = {
    active: 'Активный',
    stop: 'Приостановлена',
    nonActive: 'Неактивна'
  };

  const classes = {
    active: s.active,
    stop: s.stop,
    nonActive: s.nonActive
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusCustomerBrand = {
  status: 'approved' | 'needApprove' | 'reject';
  className?: string;
};

export const StatusCustomerBrand: FC<TStatusCustomerBrand> = ({ status, className = '' }) => {
  const statusText = {
    approved: 'Подтвержден',
    needApprove: 'Требуется проверка',
    reject: 'Отклонен'
  };

  const classes = {
    approved: s.approved,
    needApprove: s.needApprove,
    reject: s.reject
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusDiscountSizeBrand = {
  status: 'fiveProcent' | 'tenPercent' | 'twentyPercent';
  className?: string;
};

export const StatusDiscountSizeBrand: FC<TStatusDiscountSizeBrand> = ({
  status,
  className = ''
}) => {
  const statusText = {
    fiveProcent: '5%',
    tenPercent: '10%',
    twentyPercent: '20%'
  };

  const classes = {
    fiveProcent: s.fiveProcent,
    tenPercent: s.tenPercent,
    twentyPercent: s.twentyPercent
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusCRM = {
  status: 'approved' | 'reject';
  className?: string;
};

export const StatusCRM: FC<TStatusCRM> = ({ status, className = '' }) => {
  const statusText = {
    approved: 'Подтвержден',
    reject: 'Отклонен'
  };

  const classes = {
    approved: s.approved,
    reject: s.reject
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

export type TStatusClientInvitation = {
  status: 'awaiting' | 'registered' | 'nonRegistered';
  className?: string;
};

export const StatusClientInvitation: FC<TStatusClientInvitation> = ({ status, className = '' }) => {
  const statusText = {
    awaiting: 'В ожидании',
    registered: 'Зарегистрирован',
    nonRegistered: 'Не зарегистрирован'
  };

  const classes = {
    awaiting: s.awaiting,
    registered: s.registered,
    nonRegistered: s.nonRegistered
  };
  const text = statusText[status];
  return <p className={`${classes[status]} ${s.status}  ${className}`}>{text}</p>;
};

interface IStatusesOrderBrandProps {
  status: EOrderStatus;
  className?: string;
  onClick?: () => void;
}

export const StatusesOrderBrand: FC<IStatusesOrderBrandProps> = ({
  status,
  className,
  onClick
}) => (
  <div
    className={`${orderStatusesClasses[status]} ${s.status} ${className || ''}`}
    onClick={onClick}
  >
    {ORDER_STATUS_LABELS[status]}
  </div>
);
