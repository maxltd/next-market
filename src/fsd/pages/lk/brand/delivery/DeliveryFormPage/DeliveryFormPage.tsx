import Image from 'next/image';
import Link from 'next/link';
import { FC, useCallback, useEffect, useMemo } from 'react';
import { toast } from 'react-toastify';

import {
  EDeliveryDispatchTime,
  EDeliveryPreferredLabelSize
} from '@/fsd/entities/brands/model/types';
import { useStoreDeliverySettingsMutation } from '@/fsd/entities/brands/store/brand-delivery.api';
import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { IShippingZone } from '@/fsd/entities/warehouses/model/shipping-zones.';
import { useGetWarehousesQuery } from '@/fsd/entities/warehouses/store';
import { useGetShippingZonesQuery } from '@/fsd/entities/warehouses/store/shipping-zones.api';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { IOption } from '@/fsd/shared/ui/Filters/SelectUI';
import { StatusDepositoryBrand, StatusInvoicing } from '@/fsd/shared/ui/Status';
import { Column, Table } from '@/fsd/shared/ui/Table';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { IUseFormProps, TFormFile, useForm } from '@/uix/forms';
import { formatPriceSimple } from '@/uix/utils/formatters';

import { ReturnBackButton } from '../../components';

import s from './DeliveryFormPage.module.scss';

export const deliveryDispatchTimeOptions: IOption[] = [
  { label: '1 день', value: EDeliveryDispatchTime.oneDay },
  { label: '1-3 дня', value: EDeliveryDispatchTime.from1to3days },
  { label: '3-6 дней', value: EDeliveryDispatchTime.from3to6days },
  { label: '4-8 дней', value: EDeliveryDispatchTime.from4to8days },
  { label: '6-14 дней', value: EDeliveryDispatchTime.from6to14days },
  { label: '14-21 день', value: EDeliveryDispatchTime.from14to21days },
  { label: '28-35 дней', value: EDeliveryDispatchTime.from28to35days },
  { label: '42-56 дней', value: EDeliveryDispatchTime.from42to56days }
];

const deliveryPreferredLabelSizeOptions: IOption[] = [
  { label: 'А4', value: EDeliveryPreferredLabelSize.A4 },
  { label: 'А6', value: EDeliveryPreferredLabelSize.A6 }
];

const formConfig: IUseFormProps = {
  defaultValues: {
    delivery_dispatch_time: null,
    delivery_preferred_label_size: null,
    delivery_packing_list_logo_file: null,
    delivery_packing_list_image_file: null
  }
};

export const DeliveryFormPage: FC = () => {
  const { accountBrand, isAuthorized, refetchCurrentAccount } = useCurrentAccount();
  const [storeDeliverySettings] = useStoreDeliverySettingsMutation();
  const { data: warehousesList } = useGetWarehousesQuery(null, { skip: !isAuthorized });
  const { data: shippingZonesData } = useGetShippingZonesQuery(null, { skip: !isAuthorized });
  const { data: showcasesData } = useGetShowcasesQuery(null, { skip: !isAuthorized });
  const { data: countriesData } = useGetCountriesQuery();
  const { controllers, setApiErrors, resetErrors } = useForm(formConfig);

  const shippingZones = shippingZonesData ? shippingZonesData.data : [];
  const showcases = showcasesData ? showcasesData.data : [];

  const handleStoreDeliverySettings = useCallback(async () => {
    try {
      const logo = controllers.delivery_packing_list_logo_file.value as TFormFile[] | null;
      const image = controllers.delivery_packing_list_image_file.value as TFormFile[] | null;

      const response = await storeDeliverySettings({
        delivery_dispatch_time: controllers.delivery_dispatch_time.value as string | null,
        delivery_preferred_label_size: controllers.delivery_preferred_label_size.value as
          | string
          | null,
        logo: logo && logo.length ? logo[0].file || null : null,
        image: image && image.length ? image[0].file || null : null
      }).unwrap();

      if (response.success) {
        resetErrors();
        refetchCurrentAccount();

        toast.success('Данные сохранены');
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }
  }, [storeDeliverySettings, resetErrors, setApiErrors, refetchCurrentAccount, controllers]);

  useEffect(() => {
    if (accountBrand) {
      controllers.delivery_dispatch_time.onChange(accountBrand.delivery_dispatch_time || null);
      controllers.delivery_preferred_label_size.onChange(
        accountBrand.delivery_preferred_label_size || null
      );
      controllers.delivery_packing_list_logo_file.onChange(
        accountBrand.delivery_packing_list_logo_file
          ? [accountBrand.delivery_packing_list_logo_file]
          : null
      );
      controllers.delivery_packing_list_image_file.onChange(
        accountBrand.delivery_packing_list_image_file
          ? [accountBrand.delivery_packing_list_image_file]
          : null
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountBrand]);

  const settingZoneColumns: Column<IShippingZone>[] = useMemo(
    () => [
      {
        title: 'Страны',
        alignLeft: true,
        render: (zone) => (
          <p>
            {(countriesData ? countriesData.items : [])
              .filter((c) => zone.geo_countries_ids.includes(c.id))
              .map((c) => c.name)
              .join(', ')}
          </p>
        )
      },
      {
        title: 'Витрины',
        alignLeft: true,
        render: (zone) => <p>{`${zone.showcases_ids.length} / ${showcases.length}`}</p>
      },
      {
        title: 'Бесплатная доставка выше',
        alignLeft: true,
        render: (zone) => <p>{formatPriceSimple(zone.free_shipping_above)} РУБ</p>
      },
      {
        title: 'Минимальный первый заказ',
        alignLeft: true,
        render: (zone) => <p>{formatPriceSimple(zone.first_order_minimum)} РУБ</p>
      },
      {
        title: 'Минимальная сумма повторного заказа',
        alignLeft: true,
        render: (zone) => <p>{formatPriceSimple(zone.minimum_reorder_amount)} РУБ</p>
      },
      {
        title: '',
        alignRight: true,
        render: (zone) => (
          <Button preset="secondaryLink" href={`/lk/brand/delivery/shipping-zone/${zone.id}`}>
            редактировать{/*  <TrashIcon /> */}
          </Button>
        )
      }
    ],
    [showcases.length, countriesData]
  );

  return (
    <CommonBrandLayout>
      <div className={s.heading}>
        <ReturnBackButton
          linkText="Настройки"
          heading="Настройки доставки"
          href="/lk/brand/settings"
        />
      </div>

      <div className={s.columns}>
        <div className={s.columnTable}>
          <div className={s.item}>
            <Title type="h5">Настройки страны</Title>

            <Text>Выберите страны, в которые можете доставлять свои товары</Text>
          </div>

          <div className={s.tableSettingZone}>
            <div className={s.headerSettingZone}>
              <Title type="h5">Настройки зоны</Title>

              <Button preset="secondaryLink" href="/lk/brand/delivery/shipping-zone/new">
                Добавить зону
              </Button>
            </div>

            <div className={s.bodySettingZone}>
              <Table columns={settingZoneColumns} records={shippingZones} />
            </div>
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <div className={s.item}>
              <Title type="h5">Складские помещения</Title>

              <Text>Здесь вы можете управлять складами, откуда отгружается ваша продукция</Text>

              <Button preset="primarySolidLink" href="/lk/brand/warehouses/new">
                ДОБАВИТЬ НОВЫЙ СКЛАД
              </Button>
            </div>
          </div>

          <div className={s.right}>
            {warehousesList?.items.map((item) => (
              <div className={s.rightInner} key={item.id}>
                <div className={s.header}>
                  <Title type="h6">{item.name}</Title>

                  {item.is_primary_warehouse && <StatusDepositoryBrand status="main1" />}

                  {item.is_main_delivery_address && <StatusInvoicing status="invoice" />}
                </div>

                <Text className={s.text}>
                  {`${item.postcode} ${item.city} ${item.street} ${item.house_number}`}
                </Text>

                <Text className={s.link}>
                  <Link href={`/lk/brand/warehouses/${item.id}`}>Изменить настройки склада</Link>
                </Text>

                {item.is_default && (
                  <Text className={s.link}>
                    <Link href="/lk/brand/settings/company">Изменить общие настройки</Link>
                  </Text>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <div className={s.item}>
              <Title type="h5">Время отправки</Title>

              <Text>
                Настройки по умолчанию для того, сколько времени потребуется для отправки вашей
                продукции после получения заказа. Может быть перезаписан для каждого продукта. Это
                не ожидаемое время доставки, так как оно зависит от деталей доставки и пункта
                назначения.
              </Text>
            </div>
          </div>

          <div className={s.right}>
            <DropdownSimple
              preset="default"
              label="Время отгрузки (время выполнения заказа)"
              placeholder="Выберите вариант"
              controller={controllers.delivery_dispatch_time}
              options={deliveryDispatchTimeOptions}
              helpText="Настройка по умолчанию для того, сколько времени потребуется для отправки ваших продуктов. может быть перезаписан для каждого продукта"
            />
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <div className={s.item}>
              <Title type="h5">Предпочтительный размер этикетки</Title>

              <Text>
                Здесь вы можете настроить формат, в котором может быть загружена этикетка «Отправка
                с этикеткой THE MONO».
              </Text>
            </div>
          </div>

          <div className={s.right}>
            <DropdownSimple
              preset="default"
              label="Предпочтительный размер отгрузочной этикетки"
              placeholder="Выберите вариант"
              controller={controllers.delivery_preferred_label_size}
              options={deliveryPreferredLabelSizeOptions}
            />
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <div className={s.item}>
              <Title type="h5">Варианты упаковочного листа</Title>

              <Text>
                Вы можете изменить внешний вид упаковочного листа. Загрузите логотип вашей компании
                и изображение нижнего колонтитула (необязательно). Кроме того, вы можете настроить
                сортировку товаров по алфавиту.
              </Text>
            </div>
          </div>

          <div className={s.right}>
            <Title type="h6" className={s.thetitle}>
              Варианты упаковочного листа
            </Title>

            <div className={s.box} style={{ marginTop: '24px' }}>
              <Image
                className={s.image}
                src="/assets/images/crop.png"
                width={42}
                height={42}
                alt="box-image"
              />

              <div className={s.subbox}>
                <Text className={s.subHeader} style="p2">
                  Логотип
                </Text>

                <Text className={s.subtitle} style="p5">
                  Пожалуйста, загрузите логотип для упаковочного листа. Идеальный формат - 250 x 150
                  пикселей.
                </Text>
              </div>

              <SimpleFileField
                className={s.fileField}
                preset="defaultImage"
                placeholder="Файл не выбран"
                controller={controllers.delivery_packing_list_logo_file}
              />

              <SimpleFileField
                className={s.fileFieldMob}
                preset="defaultImageMob"
                placeholder="Файл не выбран"
                controller={controllers.delivery_packing_list_logo_file}
              />
            </div>

            <div className={s.box}>
              <Image
                className={s.image}
                src="/assets/images/crop.png"
                width={42}
                height={42}
                alt="box-image"
              />

              <div className={s.subbox}>
                <Text className={s.subHeader} style="p2">
                  Изображение упаковочного листа
                </Text>

                <Text className={s.subtitle} style="p5">
                  Пожалуйста, загрузите изображение нижнего колонтитула для вашего упаковочного
                  листа. Идеальный формат - 1100 х 300 пикселей.
                </Text>
              </div>

              <SimpleFileField
                className={s.fileField}
                preset="defaultImage"
                placeholder="Файл не выбран"
                controller={controllers.delivery_packing_list_image_file}
              />

              <SimpleFileField
                className={s.fileFieldMob}
                preset="defaultImageMob"
                placeholder="Файл не выбран"
                controller={controllers.delivery_packing_list_image_file}
              />
            </div>
          </div>
        </div>

        <div className={s.row}>
          <Button preset="thirdly" onClick={handleStoreDeliverySettings}>
            Сохранить
          </Button>
        </div>
      </div>
    </CommonBrandLayout>
  );
};
