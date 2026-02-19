import Link from 'next/link';
import { FC } from 'react';

import { useGetBankAccountsQuery } from '@/fsd/entities/finances/store';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './BankAccounts.module.scss';

export const BankAccounts: FC = () => {
  const { data: bankAccountsData } = useGetBankAccountsQuery();

  const bankAccounts = bankAccountsData ? bankAccountsData.items : [];

  return (
    <section className={s.section}>
      <div className={s.header}>
        <Title type="h5">Банковские счета</Title>

        <p className={s.text}>
          Выберите, на какой банковский счет <br /> вы хотите получать выплаты.
        </p>
      </div>

      <div className={s.table}>
        <div className={s.header__table}>
          <Title type="h6">Банковские счета</Title>

          <Button preset="secondaryLink" href="/lk/brand/accounts/add">
            ДОБАВИТЬ БАНКОВСКИЙ СЧЕТ
          </Button>
        </div>

        <div className={s.table__content}>
          <div className={s.header_table__content}>
            <p className={s.bankAccount}>Банковский счет</p>

            <p>Владелец счета</p>
          </div>

          {bankAccounts.length ? (
            bankAccounts.map((item) => (
              <div className={s.item} key={item.id}>
                <p className={s.account}>
                  <Link href={`/lk/brand/accounts/${item.id}`}>{item.current_account_number}</Link>
                </p>

                <p className={s.owner}>{item.cardholder_name}</p>
              </div>
            ))
          ) : (
            <p className={s.description}>
              Пожалуйста, подключите свой банковский счет, чтобы мы могли начать выплаты
            </p>
          )}
        </div>

        {bankAccounts.length ? (
          bankAccounts.map((item) => (
            <div className={s.mobileTable} key={item.id}>
              <p className={s.check}>Банковский счет</p>

              <p className={s.value}>
                <Link href={`/lk/brand/accounts/${item.id}`}>{item.current_account_number}</Link>
              </p>

              <p className={s.check}>Владелец счета</p>

              <p className={s.value}>{item.cardholder_name}</p>
            </div>
          ))
        ) : (
          <p className={s.mobileDescription}>
            Пожалуйста, подключите свой банковский счет, чтобы мы могли начать выплаты
          </p>
        )}
      </div>
    </section>
  );
};
