import { useRouter } from 'next/router';
import { FC, useCallback, useMemo } from 'react';

import { useStoreRegisterCompanyDetailsMutation } from '@/fsd/entities/buyers/store/buyer-register.api';
import { useGetEdoCompaniesQuery } from '@/fsd/entities/edo/store';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { IOption } from '@/fsd/shared/ui/Filters/SelectUI';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout/WelcomeLayout';
import { Button } from '@/uix/components/buttons';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { isNotEmpty, useForm as useMyForm } from '@/uix/forms';

import s from './CompanyDetailsPage.module.scss';

const companyUseEdoOptions: IOption[] = [
  { label: 'Да', value: 'true' },
  { label: 'Нет', value: 'false' }
];

export const CompanyDetailsPage: FC = () => {
  const router = useRouter();
  const [storeRegisterCompanyDetails] = useStoreRegisterCompanyDetailsMutation();
  const { accountBuyer, refetchCurrentAccount } = useCurrentAccount();
  const { data: edoCompanies } = useGetEdoCompaniesQuery();

  const formConfig = useMemo(
    () => ({
      defaultValues: {
        company_inn: accountBuyer?.company_inn ?? '',
        company_name: accountBuyer?.company_name ?? '',
        company_legal_address: accountBuyer?.company_legal_address ?? '',
        company_use_edo: accountBuyer?.company_use_edo ? 'true' : 'false',
        edo_company_id: accountBuyer?.edo_company_id ?? ''
      },
      validators: {
        company_inn: [isNotEmpty({ message: 'Укажите ИНН', trim: true })],
        company_name: [isNotEmpty({ message: 'Укажите ваше имя', trim: true })],
        company_legal_address: [isNotEmpty({ message: 'Укажите адрес', trim: true })],
        edo_company_id: [isNotEmpty({ message: 'Укажите ', trim: true })]
      }
    }),
    [accountBuyer]
  );

  const { values, controllers, resetErrors, setApiErrors } = useMyForm(formConfig);

  const handleSaveProduct = useCallback(async () => {
    try {
      const response = await storeRegisterCompanyDetails({
        company_inn: values.company_inn as string,
        company_name: values.company_name as string,
        company_legal_address: values.company_legal_address as string,
        company_use_edo: values.company_use_edo === 'true',
        edo_company_id: values.edo_company_id as string
      }).unwrap();

      if (response.success) {
        resetErrors();
        refetchCurrentAccount();

        router.push('/welcome/buyer/company-location');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }
  }, [
    values,
    storeRegisterCompanyDetails,
    router,
    refetchCurrentAccount,
    resetErrors,
    setApiErrors
  ]);

  const edoCompaniesOptions = useMemo<IOption[]>(
    () => edoCompanies?.list.map((c) => ({ label: c.name, value: c.id })) ?? [],
    [edoCompanies]
  );

  const isNextBtnDisabled =
    !values.company_inn ||
    !values.company_name ||
    !values.company_legal_address ||
    !values.company_use_edo ||
    (values.company_use_edo === 'true' && !values.edo_company_id);

  return (
    <WelcomeLayout step="5" steps="7" heading="Детали по вашей компании">
      <div className={s.container}>
        <div className={s.form}>
          <div className={s.inputWrapper}>
            <SmartTextField
              controller={controllers.company_inn}
              className={s.input}
              placeholder="ИНН*"
              preset="input"
              label="ИНН*"
            />
          </div>

          <div className={s.inputWrapper}>
            <SmartTextField
              controller={controllers.company_name}
              className={s.input}
              placeholder="Наименование организации*"
              preset="input"
              label="Наименование организации*"
            />
          </div>

          <div className={s.inputWrapper}>
            <SmartTextField
              controller={controllers.company_legal_address}
              className={s.input}
              placeholder="Юридический адрес организации*"
              preset="input"
              label="Юридический адрес организации*"
            />
          </div>

          <div className={s.inputWrapper}>
            <DropdownSimple
              controller={controllers.company_use_edo}
              options={companyUseEdoOptions}
              preset="default"
              label="Используете Электронный документооборот ЭДО?*"
              placeholder="Выберите вариант"
            />
          </div>

          {values.company_use_edo === 'true' && (
            <div className={s.inputWrapper}>
              <DropdownSimple
                options={edoCompaniesOptions}
                controller={controllers.edo_company_id}
                preset="default"
                label="Выбрать компанию*"
                placeholder="Выберите вариант"
              />
            </div>
          )}
        </div>

        <div className={s.btns}>
          <Button preset="secondaryLink" href="/welcome/buyer/about">
            НАЗАД
          </Button>

          <Button preset="thirdly" disabled={isNextBtnDisabled} onClick={handleSaveProduct}>
            ДАЛЕЕ
          </Button>
        </div>
      </div>
    </WelcomeLayout>
  );
};
