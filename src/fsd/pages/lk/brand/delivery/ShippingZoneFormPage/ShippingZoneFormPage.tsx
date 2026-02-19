import { useRouter } from 'next/router';
import { FC, useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';

import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import {
  useGetShippingZonesQuery,
  useStoreShippingZoneMutation
} from '@/fsd/entities/warehouses/store/shipping-zones.api';
import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { useForm } from '@/uix/forms';
import { extractErrorsFromApi } from '@/uix/utils/errors';
import { getQueryStringParam } from '@/uix/utils/router';

import { ReturnBackButton } from '../../components';

import s from './ShippingZoneFormPage.module.scss';

export const ShippingZoneFormPage: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: showcasesData } = useGetShowcasesQuery();
  const { data: countriesData } = useGetCountriesQuery();
  const { data: shippingZonesData } = useGetShippingZonesQuery(null, { skip: !uid });
  const [storeShippingZone] = useStoreShippingZoneMutation();

  const { values, controllers, resetErrors, setApiErrors, setValues } = useForm({
    defaultValues: {
      russia: false,
      europe_union: false,
      western_europe: false,
      easertn_europe: false,
      north_europe: false,
      other_world: false,
      free_shipping_above: null,
      first_order_minimum: null,
      minimum_reorder_amount: null,
      showcases_ids: [],
      geo_countries_ids: []
    }
  });

  const handleStoreShippingZone = useCallback(async () => {
    try {
      const response = await storeShippingZone({
        id: uid,
        geo_countries_ids: values.geo_countries_ids as number[],
        showcases_ids: values.showcases_ids as string[],
        free_shipping_above: values.free_shipping_above as number | null,
        first_order_minimum: values.first_order_minimum as number | null,
        minimum_reorder_amount: values.minimum_reorder_amount as number | null
      }).unwrap();

      if (response.success) {
        resetErrors();

        toast.success('Данные сохранены');

        if (!uid) {
          router.push(`/lk/brand/delivery/shipping-zone/${response.data.id}`);
        }
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      } else {
        const newErrors = extractErrorsFromApi(e);
        const error = newErrors?.geo_countries_ids || newErrors?.showcases_ids;

        if (error) {
          toast.error(error.message);
        }
      }
    }
  }, [storeShippingZone, resetErrors, setApiErrors, values, uid, router]);

  const showcases = showcasesData ? showcasesData.data : [];
  const countries = countriesData ? countriesData.items : [];

  useEffect(() => {
    if (uid && shippingZonesData) {
      const zone = shippingZonesData.data.find((zone) => zone.id === uid);

      if (zone) {
        setValues({
          geo_countries_ids: zone.geo_countries_ids,
          showcases_ids: zone.showcases_ids,
          free_shipping_above: zone.free_shipping_above,
          first_order_minimum: zone.first_order_minimum,
          minimum_reorder_amount: zone.minimum_reorder_amount
        });
      } else {
        router.push('/lk/brand/delivery');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shippingZonesData, uid, setValues]);

  return (
    <CommonBrandLayout>
      <div className={s.heading}>
        <ReturnBackButton
          heading="Добавить зону доставки"
          linkText="Настройки доставки"
          href="/lk/brand/delivery"
        />
      </div>

      <div className={s.text}>
        <div className={s.item}>
          <h5 className={s.title}>Страны</h5>

          <p className={s.subtitle}>Выберите страны, в которые вы отправляете.</p>
        </div>

        <div className={s.box}>
          <h5 className={s.subhead}>Страны</h5>

          <div className={s.columns}>
            <div className={s.countryList}>
              {countries.map((c) => (
                <div className={s.countryCheckbox} key={c.id}>
                  <Checkbox
                    label={c.name}
                    checked={(values.geo_countries_ids as number[]).includes(c.id)}
                    onChange={(e) => {
                      const set = new Set(values.geo_countries_ids as number[]);

                      if (e.target.checked) {
                        set.add(c.id);
                      } else {
                        set.delete(c.id);
                      }

                      controllers.geo_countries_ids.onChange(Array.from(set));
                    }}
                  />
                </div>
              ))}

              {false && (
                <>
                  <div className={s.countryCheckbox}>
                    <Checkbox
                      label="Российская федерация"
                      checked={!!controllers.russia.value}
                      onChange={(e) => {
                        controllers.russia.onChange(e.target.value);
                      }}
                    />

                    {false && <ChevronLeftIcon className={s.arrowIcon} />}
                  </div>

                  <div className={s.countryCheckbox}>
                    <Checkbox
                      label="Страны ЕС"
                      checked={!!controllers.europe_union.value}
                      onChange={(e) => {
                        controllers.europe_union.onChange(e.target.value);
                      }}
                    />

                    <ChevronLeftIcon className={s.arrowIcon} />
                  </div>

                  <div className={s.countryCheckbox}>
                    <Checkbox label="Западная Европа " formProps={controllers.western_europe} />

                    <ChevronLeftIcon className={s.arrowIcon} />
                  </div>

                  <div className={s.countryCheckbox}>
                    <Checkbox label="Восточная Европа" formProps={controllers.easertn_europe} />

                    <ChevronLeftIcon className={s.arrowIcon} />
                  </div>

                  <div className={s.countryCheckbox}>
                    <Checkbox label="Северная Америка" formProps={controllers.north_europe} />

                    <ChevronLeftIcon className={s.arrowIcon} />
                  </div>

                  <div className={s.countryCheckbox}>
                    <Checkbox label="Остальной мир" formProps={controllers.other_world} />

                    <ChevronLeftIcon className={s.arrowIcon} />
                  </div>
                </>
              )}
            </div>

            <div className={s.countries}>
              {false && (
                <>
                  <div className={s.currentCountry}>
                    <Checkbox label="Беларусь" />
                  </div>

                  <div className={s.currentCountry}>
                    <Checkbox label="Бельгия" />
                  </div>

                  <div className={s.currentCountry}>
                    <Checkbox label="Болгария" />
                  </div>

                  <div className={s.currentCountry}>
                    <Checkbox label="Чешская республика" />
                  </div>

                  <div className={s.currentCountry}>
                    <Checkbox label="Дания" />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={s.text}>
        <div className={s.item}>
          <h5 className={s.title}>Стоимость доставки</h5>

          <p className={s.subtitle}>
            Укажите свои условия доставки и минимальную стоимость заказа здесь.
          </p>
        </div>

        <div className={s.box}>
          <div className={s.input}>
            <SmartTextField
              controller={controllers.free_shipping_above}
              type="number"
              preset="input"
              suffix="РУБ"
              label="Бесплатная доставка выше"
              hideNumberArrows
            />
          </div>

          <div className={s.inputs}>
            <SmartTextField
              controller={controllers.first_order_minimum}
              type="number"
              preset="input"
              suffix="РУБ"
              label="Минимальный первый заказ"
              helpText="Какую минимальную сумму розничный торговец должен потратить на свой первый заказ?"
              hideNumberArrows
            />

            <SmartTextField
              controller={controllers.minimum_reorder_amount}
              type="number"
              preset="input"
              suffix="РУБ"
              label="Минимальная сумма повторного заказа"
              helpText="Какую минимальную сумму должен потратить розничный торговец, если он захочет повторно заказать товары в вашем магазине?"
              hideNumberArrows
            />
          </div>
        </div>
      </div>

      <div className={s.text}>
        <div className={s.item}>
          <h5 className={s.title}>Витрины магазинов</h5>

          <p className={s.subtitle}>Выберите витрины, которые должны быть активны в этой зоне.</p>
        </div>

        <div className={s.box}>
          <h5 className={s.subhead}>Витрины магазинов</h5>

          <table className={s.table}>
            <thead>
              <tr>
                <th>Витрина магазина</th>

                <th>Включено</th>
              </tr>
            </thead>

            <tbody>
              {showcases.map((s) => (
                <tr key={s.id}>
                  <td>{s.shop_name}</td>

                  <td>
                    <Checkbox
                      checked={(values.showcases_ids as string[]).includes(s.id)}
                      onChange={(e) => {
                        const set = new Set(values.showcases_ids as string[]);

                        if (e.target.checked) {
                          set.add(s.id);
                        } else {
                          set.delete(s.id);
                        }

                        controllers.showcases_ids.onChange(Array.from(set));
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={s.btns}>
        <Button preset="thirdly" onClick={handleStoreShippingZone}>
          Сохранить
        </Button>
      </div>
    </CommonBrandLayout>
  );
};
