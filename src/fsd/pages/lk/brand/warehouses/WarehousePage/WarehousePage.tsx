import { useForm } from '@mantine/form';
import { useRouter } from 'next/router';
import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import {
  ICreateWarehousePayload,
  useCreateWarehouseMutation,
  useGetWarehouseQuery,
  useUpdateWarehouseMutation
} from '@/fsd/entities/warehouses/store';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { Checkbox, InputText, Select } from '@/fsd/shared/ui';
import { DeleteModal } from '@/fsd/shared/ui/Modal/DeleteModal/DeleteModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { extractErrorsFromApiPlain } from '@/uix/utils/errors';

import { ReturnBackButton } from '../../components/ReturnBackButton';

import s from './WarehousePage.module.scss';

export const WarehousePage: FC = () => {
  const router = useRouter();
  const { data: countriesData } = useGetCountriesQuery();
  const [createWarehouse] = useCreateWarehouseMutation();
  const [updateWarehouse] = useUpdateWarehouseMutation();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: warehouse = null } = useGetWarehouseQuery(uid || '', {
    skip: !uid
  });

  const form = useForm({
    initialValues: {
      name: '',
      street: '',
      house_number: '',
      postcode: '',
      city: '',
      geo_country_id: '',
      nds_number: '',
      ogrn: '',
      inn: '',
      is_main_delivery_address: false,
      is_primary_warehouse: false
    }
  });

  const [isVisibleDeleteModal, setIsVisibleDeleteModal] = useState(false);

  const countriesOptions = useMemo(
    () => countriesData?.items.map((c) => ({ label: c.name, value: `${c.id}` })) ?? [],
    [countriesData]
  );

  const handleClickModal = useCallback(() => {
    setIsVisibleDeleteModal((isVisibleDeleteModal) => !isVisibleDeleteModal);
  }, []);

  const handleSubmit = useCallback(async () => {
    try {
      const payload: ICreateWarehousePayload = {
        ...form.values,
        geo_country_id: isFinite(parseInt(form.values.geo_country_id))
          ? parseInt(form.values.geo_country_id)
          : null
      };

      const response = warehouse?.id
        ? await updateWarehouse({ id: warehouse.id, ...payload }).unwrap()
        : await createWarehouse(payload).unwrap();

      if (response.success) {
        form.clearErrors();

        toast.success('Данные сохранены');

        if (!warehouse && response.warehouse) {
          router.push(`/lk/brand/warehouses/${response.warehouse.id}`);
        }
      }
    } catch (e) {
      const errors = extractErrorsFromApiPlain(e);

      if (errors) {
        form.setErrors(errors);
      }
    }
  }, [router, createWarehouse, updateWarehouse, warehouse, form]);

  useEffect(() => {
    if (warehouse) {
      form.initialize({
        name: warehouse.name ?? '',
        street: warehouse.street ?? '',
        house_number: warehouse.house_number ?? '',
        postcode: warehouse.postcode ?? '',
        city: warehouse.city ?? '',
        geo_country_id: `${warehouse.geo_country_id || ''}`,
        nds_number: warehouse.nds_number ?? '',
        ogrn: warehouse.ogrn ?? '',
        inn: warehouse.inn ?? '',
        is_main_delivery_address: warehouse.is_main_delivery_address ?? false,
        is_primary_warehouse: warehouse.is_primary_warehouse ?? false
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [warehouse]);

  return (
    <CommonBrandLayout>
      <ReturnBackButton
        linkText="Настройки доставки"
        heading="Добавить новый склад"
        href="/lk/brand/delivery"
      />

      <div className={s.columns}>
        <div className={s.left}>
          <Title type="h5">Детали склада</Title>

          <Text>Настройте свой склад.</Text>
        </div>

        <div className={s.right}>
          <div className={s.inputLongWrapper}>
            <InputText label="Название" formProps={form.getInputProps('name')} />
          </div>

          <div className={s.box}>
            <div className={s.inputBig}>
              <InputText label="Улица" formProps={form.getInputProps('street')} />
            </div>

            <div className={s.inputSmall}>
              <InputText label="Номер дома" formProps={form.getInputProps('house_number')} />
            </div>
          </div>

          <div className={s.boxInputHalf}>
            <div className={s.inputHalf}>
              <InputText label="Почтовый индекс" formProps={form.getInputProps('postcode')} />
            </div>

            <div className={s.inputHalf}>
              <InputText label="Город" formProps={form.getInputProps('city')} />
            </div>
          </div>

          <Select
            label="Страна"
            data={countriesOptions}
            formProps={form.getInputProps('geo_country_id')}
          />

          <div className={s.box}>
            <div className={s.inputThree}>
              <InputText label="Номер НДС" formProps={form.getInputProps('nds_number')} />
            </div>

            <div className={s.inputThree}>
              <InputText label="ОГРН" formProps={form.getInputProps('ogrn')} />
            </div>

            <div className={s.inputThree}>
              <InputText label="ИНН" formProps={form.getInputProps('inn')} />
            </div>
          </div>

          <div className={s.checkbox}>
            <Checkbox
              label="Это мой адрес доставки"
              size="sm"
              formProps={form.getInputProps('is_main_delivery_address')}
            />

            <Text className={s.text} style="p6">
              Если вы установите это место в качестве места доставки, текущее место доставки не
              будет установлено.
            </Text>
          </div>

          <div className={s.checkbox}>
            <Checkbox
              label="Это мой основной склад"
              size="sm"
              formProps={form.getInputProps('is_primary_warehouse')}
            />

            <Text className={s.text} style="p6">
              Если вы установите этот склад в качестве основного, текущий основной склад будет
              удален.
            </Text>
          </div>
        </div>
      </div>

      <div className={s.btns}>
        {warehouse && !warehouse.is_default && (
          <Button preset="cancel" onClick={handleClickModal}>
            УДАЛИТЬ
          </Button>
        )}

        <Button preset="thirdly" onClick={handleSubmit}>
          {uid ? 'СОХРАНИТЬ' : 'СОЗДАТЬ'}
        </Button>
      </div>

      <DeleteModal
        heading="Удалить склад"
        opened={isVisibleDeleteModal}
        onClose={handleClickModal}
      />
    </CommonBrandLayout>
  );
};
