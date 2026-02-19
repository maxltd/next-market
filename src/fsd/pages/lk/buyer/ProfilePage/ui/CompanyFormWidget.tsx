import { ComboboxItem } from '@mantine/core/lib/components/Combobox/Combobox.types';
import { useForm } from '@mantine/form';
import { uniqBy } from 'lodash';
import { FC, useCallback, useEffect, useMemo } from 'react';
import { toast } from 'react-toastify';

import {
  TOTAL_MONTH_PURCHASE_SUM_OPTIONS,
  TOTAL_ONLINE_PURCHASES_OPTIONS
} from '@/fsd/entities/buyers/constants/purchases';
import {
  OFFLINE_SHOPS_COUNT_OPTIONS,
  ONLINE_SHOPS_COUNT_OPTIONS
} from '@/fsd/entities/buyers/constants/shops';
import { IBuyerProfile } from '@/fsd/entities/buyers/model/buyer-profile';
import { IBuyerCompanyRequest } from '@/fsd/entities/buyers/model/buyer-profile.http';
import { IBuyerMsrpRange } from '@/fsd/entities/buyers/model/types';
import { useStoreCompanyInfoMutation } from '@/fsd/entities/buyers/store/buyer-profile-owned.api';
import {
  useGetBrandBusinessCategoriesQuery,
  useGetBuyerBusinessCategoriesQuery
} from '@/fsd/entities/categories/store/categories.api';
import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import {
  CardSimple,
  Checkbox,
  InputPhone,
  InputText,
  MultiSelect,
  SegmentedControl,
  Select
} from '@/fsd/shared/ui';
import { Divider } from '@/fsd/shared/ui/Divider';
import { Button } from '@/uix/components/buttons';
import { extractErrorsFromApiPlain } from '@/uix/utils/errors';

import s from '../ProfilePage.module.scss';

const yearStartOfBusinessOptions = (() => {
  const data: ComboboxItem[] = [];

  for (let start = new Date().getFullYear(); start >= 1950; start--) {
    data.push({ label: `${start}`, value: `${start}` });
  }

  return data;
})();

const MSRP_RANGES = [
  { label: '₽', value: IBuyerMsrpRange.LOW },
  { label: '₽₽', value: IBuyerMsrpRange.MEDIUM },
  { label: '₽₽₽', value: IBuyerMsrpRange.HIGH }
];

const cardClasses = {
  outer: s.cardOuter,
  inner: s.cardInner
};

interface IProps {
  profile: IBuyerProfile | null;
}

export const CompanyFormWidget: FC<IProps> = ({ profile }) => {
  const { data: countriesData } = useGetCountriesQuery();
  const { data: buyerBusinessCategories } = useGetBuyerBusinessCategoriesQuery();
  const { data: brandBusinessCategories } = useGetBrandBusinessCategoriesQuery();
  const [storeCompanyInfo] = useStoreCompanyInfoMutation();

  const form = useForm<IBuyerCompanyRequest>({
    initialValues: {
      company_name: undefined,
      company_title: undefined,
      company_inn: undefined,
      company_ogrn: undefined,
      nds_number: undefined,
      without_nds: false,
      checking_account: undefined,
      bank_bik: undefined,
      email_company: undefined,
      email_accounting: undefined,
      phone_company: undefined,
      phone_company_second: undefined,
      country_id: undefined,
      city: undefined,
      postcode: undefined,
      street: undefined,
      house_number: undefined,
      site: undefined,
      vk_link: undefined,
      tg_link: undefined,
      year_start_of_business: undefined,
      business_categories_ids: [],
      is_shop_just_opening: false,
      offline_shops_count: undefined,
      online_shops_count: undefined,
      msrp_range: undefined,
      total_month_purchase_sum: undefined,
      total_online_purchases: undefined
    }
  });

  const countriesOptions = useMemo(
    () => countriesData?.items.map((c) => ({ label: c.name, value: `${c.id}` })) ?? [],
    [countriesData]
  );

  const businessCategoriesOptions = useMemo<ComboboxItem[]>(
    () =>
      uniqBy(
        [...(buyerBusinessCategories?.data || []), ...(brandBusinessCategories?.data || [])],
        'id'
      ).map((c) => ({
        label: c.title,
        value: `${c.id}`
      })),
    [buyerBusinessCategories, brandBusinessCategories]
  );

  const handleSubmit = useCallback(async () => {
    try {
      const response = await storeCompanyInfo(form.values).unwrap();

      if (response.success) {
        form.clearErrors();

        toast.success('Данные успешно сохранены');
      }
    } catch (e) {
      form.setErrors(extractErrorsFromApiPlain(e) ?? {});

      toast.error('Проверьте корректность заполнения формы');
    }
  }, [storeCompanyInfo, form]);

  useEffect(() => {
    if (profile) {
      form.initialize({
        company_name: profile.company_name || undefined,
        company_title: profile.company_title || undefined,
        company_inn: profile.company_inn || undefined,
        company_ogrn: profile.company_ogrn || undefined,
        nds_number: profile.nds_number || undefined,
        without_nds: profile.without_nds || false,
        checking_account: profile.checking_account || undefined,
        bank_bik: profile.bank_bik || undefined,
        email_company: profile.email_company || undefined,
        email_accounting: profile.email_accounting || undefined,
        phone_company: profile.phone_company || undefined,
        phone_company_second: profile.phone_company_second || undefined,
        country_id: profile.country_id ? profile.country_id + '' : undefined,
        city: profile.city || undefined,
        postcode: profile.postcode || undefined,
        street: profile.street || undefined,
        house_number: profile.house_number || undefined,
        site: profile.site || undefined,
        vk_link: profile.vk_link || undefined,
        tg_link: profile.tg_link || undefined,
        year_start_of_business: profile.year_start_of_business || undefined,
        business_categories_ids: profile.business_categories_ids || [],
        is_shop_just_opening: profile.is_shop_just_opening || false,
        offline_shops_count: profile.offline_shops_count || undefined,
        online_shops_count: profile.online_shops_count || undefined,
        msrp_range: profile.msrp_range || undefined,
        total_month_purchase_sum: profile.total_month_purchase_sum || undefined,
        total_online_purchases: profile.total_online_purchases || undefined
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, form.initialize]);

  return (
    <CardSimple heading="Компания" classes={cardClasses}>
      <InputText
        className={s.input}
        label="Наименование организации"
        placeholder="Введите название организации"
        formProps={form.getInputProps('company_name')}
      />

      <InputText
        className={s.input}
        label="Название магазина(ов)"
        placeholder="Введите название магазина(ов)"
        formProps={form.getInputProps('company_title')}
      />

      <InputText
        className={s.input}
        label="ИНН"
        placeholder="Введите ИНН компании"
        formProps={form.getInputProps('company_inn')}
      />

      <InputText
        className={s.input}
        label="ОГРН"
        placeholder="Введите ОГРН компании"
        formProps={form.getInputProps('company_ogrn')}
      />

      <InputText
        className={s.input}
        label="Номер НДС"
        placeholder="Введите номер плательщика НДС"
        formProps={form.getInputProps('nds_number')}
      />

      <Checkbox
        className={s.checkbox}
        label="Я работаю без НДС"
        formProps={form.getInputProps('without_nds')}
      />

      <InputText
        className={s.input}
        label="Расчетный счет"
        placeholder="Введите номер расчетного счета"
        formProps={form.getInputProps('checking_account')}
      />

      <InputText
        className={s.input}
        label="БИК Банка"
        placeholder="Введите БИК вашего банка"
        formProps={form.getInputProps('bank_bik')}
      />

      <Divider noMargin />

      <InputText
        className={s.input}
        label="Email компании"
        placeholder="Ваш email"
        description="Письма будут отправляться на этот адрес"
        formProps={form.getInputProps('email_company')}
      />

      <InputText
        className={s.input}
        label="Email для бухгалтерии"
        placeholder="Email бухгалтерии"
        description="На этот адрес будут отправляться электронные письма, связанные с финансами."
        formProps={form.getInputProps('email_accounting')}
      />

      <InputPhone
        label="Номер телефона"
        className={s.input}
        formProps={form.getInputProps('phone_company')}
      />

      <InputPhone
        label="Номер телефона 2"
        className={s.input}
        formProps={form.getInputProps('phone_company_second')}
      />

      <Divider noMargin />

      <Select
        className={s.input}
        label="Страна"
        placeholder="Выберите вариант"
        data={countriesOptions}
        formProps={form.getInputProps('country_id')}
      />

      <div className={s.blankPart} />

      <InputText
        className={s.input}
        label="Город"
        placeholder="Город юридического адреса"
        formProps={form.getInputProps('city')}
      />

      <InputText
        className={s.input}
        label="Почтовый индекс"
        placeholder="Введите индекс"
        formProps={form.getInputProps('postcode')}
      />

      <InputText
        className={s.input}
        label="Улица"
        placeholder="Введите улицу"
        formProps={form.getInputProps('street')}
      />

      <InputText
        className={s.input}
        label="Номер дома"
        placeholder="Введите номер дома"
        formProps={form.getInputProps('house_number')}
      />

      <Divider noMargin />

      <InputText
        className={s.input}
        label="Веб-сайт"
        placeholder="Введите адрес Вашего веб-сайта"
        formProps={form.getInputProps('site')}
      />

      <div className={s.blankPart} />

      <InputText
        className={s.input}
        label="ВКонтакте"
        placeholder="Укажите ссылку на магазин"
        formProps={form.getInputProps('vk_link')}
      />

      <InputText
        className={s.input}
        label="Телеграм"
        placeholder="@username"
        formProps={form.getInputProps('tg_link')}
      />

      <Divider noMargin />

      <Select
        className={s.input}
        label="Когда вы начали свой бизнес?"
        placeholder="Выберите вариант"
        data={yearStartOfBusinessOptions}
        formProps={form.getInputProps('year_start_of_business')}
      />

      <MultiSelect
        className={s.input}
        label="Тип магазина"
        placeholder="Выберите вариант"
        data={businessCategoriesOptions}
        formProps={form.getInputProps('business_categories_ids')}
      />

      <Checkbox
        className={s.input}
        label="Я только открываю свой магазин"
        formProps={form.getInputProps('is_shop_just_opening')}
      />

      <div className={s.blankPart} />

      <Select
        className={s.input}
        label="Физические магазины"
        placeholder="Выберите вариант"
        data={OFFLINE_SHOPS_COUNT_OPTIONS}
        formProps={form.getInputProps('offline_shops_count')}
      />

      <Select
        className={s.input}
        label="Интернет-магазины"
        placeholder="Выберите вариант"
        data={ONLINE_SHOPS_COUNT_OPTIONS}
        formProps={form.getInputProps('online_shops_count')}
      />

      <div>
        <SegmentedControl
          label="В каком диапазоне MSRP (рекомендуемой розничной цены) вы собираетесь покупать продукты?"
          data={MSRP_RANGES}
          formProps={form.getInputProps('msrp_range')}
        />
      </div>

      <Select
        className={s.input}
        label="Сколько вы покупаете в среднем ежегодно (ваш общий объем)?"
        placeholder="Выберите вариант"
        data={TOTAL_MONTH_PURCHASE_SUM_OPTIONS}
        formProps={form.getInputProps('total_month_purchase_sum')}
      />

      <Select
        className={s.input}
        label="Сколько из этого покупается в Интернете?"
        placeholder="Выберите вариант"
        data={TOTAL_ONLINE_PURCHASES_OPTIONS}
        formProps={form.getInputProps('total_online_purchases')}
      />

      <Divider noMargin />

      <Button className="uix-x-button-thirdly uix-x-button-margin-left" onClick={handleSubmit}>
        Сохранить информацию О компании
      </Button>
    </CardSimple>
  );
};
