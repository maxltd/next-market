import { useRouter } from 'next/router';
import { FC, useCallback, useMemo } from 'react';

import { useStoreRegisterCompanyDetailsMutation } from '@/fsd/entities/brands/store/brand-register.api';
import { useGetEdoCompaniesQuery } from '@/fsd/entities/edo/store';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { IOption } from '@/fsd/shared/ui/Filters/SelectUI';
import { WelcomeLayout } from '@/fsd/widgets/welcome/WelcomeLayout/WelcomeLayout';
import { Button } from '@/uix/components/buttons';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { isNotEmpty, useForm } from '@/uix/forms';

import s from './CompanyDetailsPage.module.scss';

const companyUseEdoOptions: IOption[] = [
  { label: 'Да', value: 'true' },
  { label: 'Нет', value: 'false' }
];

export const CompanyDetailsPage: FC = () => {
  const router = useRouter();
  const [storeRegisterCompanyDetails] = useStoreRegisterCompanyDetailsMutation();
  const { accountBrand, refetchCurrentAccount } = useCurrentAccount();
  const { data: edoCompanies } = useGetEdoCompaniesQuery();

  const formConfig = useMemo(
    () => ({
      defaultValues: {
        company_inn: accountBrand?.company_inn ?? '',
        company_name: accountBrand?.company_name ?? '',
        company_legal_address: accountBrand?.company_legal_address ?? '',
        company_use_edo: accountBrand?.company_use_edo ? 'true' : 'false',
        edo_company_id: accountBrand?.edo_company_id ?? ''
      },
      validators: {
        company_inn: [isNotEmpty({ message: 'Укажите инн', trim: true })],
        company_name: [isNotEmpty({ message: 'Укажите наименование', trim: true })],
        company_legal_address: [isNotEmpty({ message: 'Укажите адрес', trim: true })],
        company_use_edo: [isNotEmpty({ message: 'Укажите статус ЭДО', trim: true })]
      }
    }),
    [accountBrand]
  );

  const { values, controllers, resetErrors, setApiErrors } = useForm(formConfig);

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

  const handleSaveProduct = useCallback(async () => {
    try {
      const response = await storeRegisterCompanyDetails({
        company_inn: values?.company_inn as string,
        company_name: values?.company_name as string,
        company_legal_address: values?.company_legal_address as string,
        company_use_edo: values?.company_use_edo === 'true',
        edo_company_id: values?.edo_company_id as string
      }).unwrap();

      if (response.success) {
        resetErrors();

        router.push('/welcome/brand/company-location');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }

    refetchCurrentAccount();
  }, [
    values,
    router,
    resetErrors,
    setApiErrors,
    storeRegisterCompanyDetails,
    refetchCurrentAccount
  ]);

  return (
    <WelcomeLayout heading="Детали по вашей компании" step="5" steps="6">
      <div className={s.container}>
        <div className={s.form}>
          <SmartTextField
            controller={controllers.company_inn}
            placeholder="ИНН*"
            preset="input"
            label="ИНН*"
          />

          <SmartTextField
            controller={controllers.company_name}
            placeholder="Введите наименование вашей компании"
            label="Наименование организации*"
            preset="input"
          />

          <SmartTextField
            controller={controllers.company_legal_address}
            placeholder="Введите юридический адрес компании"
            label="Юридический адрес организации*"
            preset="input"
          />

          <DropdownSimple
            label="Используете Электронный документооборот ЭДО?*"
            controller={controllers.company_use_edo}
            options={companyUseEdoOptions}
            preset="default"
          />

          {values.company_use_edo === 'true' && (
            <DropdownSimple
              label="Выбрать компанию"
              controller={controllers.edo_company_id}
              options={edoCompaniesOptions}
              preset="default"
            />
          )}
        </div>

        <div className={s.buttons}>
          <Button preset="secondaryLink" href="/welcome/brand/about">
            назад
          </Button>

          <Button preset="thirdly" onClick={handleSaveProduct} disabled={isNextBtnDisabled}>
            далее
          </Button>
        </div>
      </div>
    </WelcomeLayout>
  );
};
