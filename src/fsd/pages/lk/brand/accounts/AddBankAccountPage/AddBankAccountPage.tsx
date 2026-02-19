import { useRouter } from 'next/router';
import { FC, useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import {
  ICreateBankAccountPayload,
  useCreateBankAccountMutation,
  useGetBankAccountQuery,
  useUpdateBankAccountMutation
} from '@/fsd/entities/finances/store';
import { TValidationMappedErrors, extractSyntheticErrorFromApi } from '@/fsd/shared/helpers/errors';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Input } from '@/fsd/shared/ui/Input';
import { DeleteModal } from '@/fsd/shared/ui/Modal/DeleteModal/DeleteModal';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../../components';

import s from './AddBankAccountPage.module.scss';

export const AddBankAccountPage: FC = () => {
  const router = useRouter();
  const [createBankAccount] = useCreateBankAccountMutation();
  const [updateBankAccount] = useUpdateBankAccountMutation();
  const { refetchCurrentAccount } = useCurrentAccount();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: bankAccount = null } = useGetBankAccountQuery(uid || '', {
    skip: !uid
  });

  const [errors, setErrors] = useState<TValidationMappedErrors>({});
  const [isVisibleDeleteModal, setIsVisibleDeleteModal] = useState(false);
  const [currentAccountNumber, setCurrentAccountNumber] = useState(
    () => bankAccount?.current_account_number ?? ''
  );
  const [bankBik, setBankBik] = useState(() => bankAccount?.bank_bik ?? '');
  const [bankName, setBankName] = useState(() => bankAccount?.bank_name ?? '');
  const [correspondentBankAccount, setCorrespondentBankAccount] = useState(
    () => bankAccount?.correspondent_bank_account ?? ''
  );
  const [cardholderName, setCardholderName] = useState(() => bankAccount?.cardholder_name ?? '');

  const handleClickModal = useCallback(() => {
    setIsVisibleDeleteModal((isVisibleDeleteModal) => !isVisibleDeleteModal);
  }, []);

  const handleSubmit = useCallback(async () => {
    try {
      const payload: ICreateBankAccountPayload = {
        current_account_number: currentAccountNumber,
        bank_bik: bankBik,
        bank_name: bankName,
        correspondent_bank_account: correspondentBankAccount,
        cardholder_name: cardholderName
      };

      const response = bankAccount?.id
        ? await updateBankAccount({ id: bankAccount.id, ...payload }).unwrap()
        : await createBankAccount(payload).unwrap();

      if (response.success) {
        setErrors({});

        toast.success('Данные сохранены');

        refetchCurrentAccount();

        if (!bankAccount && response.bankAccount) {
          router.push(`/lk/brand/accounts/${response.bankAccount.id}`);
        }
      }
    } catch (e) {
      const errors = extractSyntheticErrorFromApi(e);

      if (errors) {
        setErrors(errors.details || {});
      } else {
        console.error(e);
      }
    }
  }, [
    router,
    currentAccountNumber,
    bankBik,
    bankName,
    correspondentBankAccount,
    cardholderName,
    bankAccount,
    refetchCurrentAccount,
    createBankAccount,
    updateBankAccount
  ]);

  useEffect(() => {
    if (bankAccount) {
      setCurrentAccountNumber(bankAccount.current_account_number ?? '');
      setBankBik(bankAccount.bank_bik ?? '');
      setBankName(bankAccount.bank_name ?? '');
      setCorrespondentBankAccount(bankAccount.correspondent_bank_account ?? '');
      setCardholderName(bankAccount.cardholder_name ?? '');
    }
  }, [bankAccount]);

  return (
    <CommonBrandLayout classNameChildren={s.wrapper}>
      <ReturnBackButton
        className={s.returnBackButton}
        linkText="Настройки"
        heading="Счета и расчеты"
        href="/lk/brand/accounts"
      />

      <div className={s.content}>
        <div className={s.header}>
          <Title type="h5">Банковские счета</Title>

          <p>Выберите, на какой банковский счет вы хотите переводить выплаты.</p>
        </div>

        <div className={s.table}>
          <div className={s.table__header}>
            <Title type="h5">Введите реквизиты вашего счета</Title>
          </div>

          <div className={s.table__content}>
            <Input
              className={s.input}
              placeholder="Номер расчетного счета"
              label="Номер расчетного счета"
              value={currentAccountNumber}
              error={errors.current_account_number}
              errorText={!!errors.current_account_number}
              onChange={setCurrentAccountNumber}
            />

            <Input
              className={s.input}
              placeholder="БИК банка"
              label="БИК банка"
              value={bankBik}
              error={errors.bank_bik}
              errorText={!!errors.bank_bik}
              onChange={setBankBik}
            />

            <Input
              className={s.input}
              placeholder="Банк"
              label="Банк"
              value={bankName}
              error={errors.bank_name}
              errorText={!!errors.bank_name}
              onChange={setBankName}
            />

            <Input
              className={s.input_last}
              placeholder="Корреспондентский счет банка"
              label="Корреспондентский счет банка"
              value={correspondentBankAccount}
              error={errors.correspondent_bank_account}
              errorText={!!errors.correspondent_bank_account}
              onChange={setCorrespondentBankAccount}
            />

            <Input
              className={s.input_last}
              placeholder="Наименование организации"
              label="Наименование организации"
              value={cardholderName}
              error={errors.cardholder_name}
              errorText={!!errors.cardholder_name}
              onChange={setCardholderName}
            />
          </div>
        </div>
      </div>

      <div className={s.form}>
        {!!bankAccount && (
          <Button preset="cancel" onClick={handleClickModal}>
            УДАЛИТЬ
          </Button>
        )}

        <Button preset="thirdly" onClick={handleSubmit}>
          {uid ? 'СОХРАНИТЬ' : 'ДОБАВИТЬ'}
        </Button>
      </div>

      <DeleteModal
        heading="Удалить счет"
        opened={isVisibleDeleteModal}
        onClose={handleClickModal}
      />
    </CommonBrandLayout>
  );
};
