import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useCallback, useEffect, useState } from 'react';

import { useCheckoutCartMutation, useGetCartQuery } from '@/fsd/entities/orders/store/cart.api';
import { ArrowDownIcon } from '@/fsd/shared/assets/icons/ArrowDownIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { ContactUsPlate } from '@/fsd/shared/ui/ContactUsPlate';
import { ProtectionPlate } from '@/fsd/shared/ui/ProtectionPlate';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { formatPriceSimple } from '@/uix/utils/formatters';

import { CartProductCard } from './CartProductCard/CartProductCard';

import s from './CartPage.module.scss';

const brandOrdinalRules = new Intl.PluralRules('ru-RU');

const suffixes = new Map([
  ['one', 'бренд'],
  ['two', 'бренда'],
  ['few', 'бренда'],
  ['other', 'брендов'],
  ['many', 'брендов']
]);

export const CartPage: FC = () => {
  const router = useRouter();
  const { data: cartData, isLoading } = useGetCartQuery();
  const [checkoutCart] = useCheckoutCartMutation();

  const [showcasesForCheckout, setShowcasesForCheckout] = useState(new Set<string>());

  const checkout = useCallback(
    async (showcasesIds: Set<string>) => {
      const data = await checkoutCart({ showcases_ids: Array.from(showcasesIds) }).unwrap();

      if (data.success) {
        router.push('/lk/buyer/cart/checkout');
      }
    },
    [checkoutCart, router]
  );

  const cart = cartData ? cartData.data : null;

  useEffect(() => {
    if (cart) {
      setShowcasesForCheckout((set) => (set.size ? set : new Set(cart.checkout_showcases)));
    }
  }, [cart]);

  if (isLoading || !cart || !cart.showcases.length) {
    return (
      <CommonGuestLayout isDark>
        <section className={s.emptyOuter}>
          <div className={s.emptyInner}>
            <div className={s.emptyHead}>В корзине пока пусто</div>

            <div className={s.emptyBody}>
              Перейдите в <Link href="/fashion">каталог</Link> и начните ваши покупки!
            </div>
          </div>
        </section>
      </CommonGuestLayout>
    );
  }

  const showcases = cart.showcases;
  const deliverySum = cart.delivery_sum;
  const totalProductsSum = cart.showcases.reduce<number>(
    (sum, showcase) => sum + showcase.total_sum,
    0
  );
  const totalSum = totalProductsSum + deliverySum;
  const showcasesForCheckoutCount = showcasesForCheckout.size;
  const brandRule = brandOrdinalRules.select(showcasesForCheckoutCount);

  return (
    <CommonGuestLayout isDark>
      <div className={s.columns}>
        <div className={s.column}>
          {showcases.map((showcase) => (
            <CartProductCard
              key={showcase.id}
              showcase={showcase}
              onCheckout={() => {
                const set = new Set([showcase.id]);

                setShowcasesForCheckout(set);
                checkout(set);
              }}
            />
          ))}
        </div>

        <div className={s.columnTwo}>
          <div className={s.item}>
            <Title type="h5" className={s.title}>
              Обзор заказов
            </Title>

            <div className={s.nds}>
              {showcases.map((showcase) => (
                <div className={s.theitem} key={showcase.id}>
                  <Checkbox
                    size="sm"
                    checked={showcasesForCheckout.has(showcase.id)}
                    label={showcase.shop_name}
                    onChange={(e) => {
                      setShowcasesForCheckout((set) => {
                        if (e.target.checked) {
                          set.add(showcase.id);
                        } else {
                          set.delete(showcase.id);
                        }

                        return new Set(set);
                      });
                    }}
                  />

                  {showcase.min_order_sum > showcase.total_sum ? (
                    <Text className={s.icon}>!</Text>
                  ) : (
                    <Text>{formatPriceSimple(showcase.total_sum)}</Text>
                  )}
                </div>
              ))}
            </div>

            <div className={s.products}>
              <div className={s.product}>
                <Text>Продукты</Text>

                <Text>{formatPriceSimple(totalProductsSum)} руб</Text>
              </div>

              <div className={s.product}>
                <div className={s.delivery__wrapper}>
                  <Text>Стоимость доставки</Text>
                </div>

                <Text>{deliverySum ? `${formatPriceSimple(deliverySum)} руб` : 'Бесплатно'}</Text>
              </div>

              <div className={s.productMain}>
                <Text style="p2">Итоговая стоимость</Text>

                <Text style="p2">{formatPriceSimple(totalSum)} руб</Text>
              </div>
            </div>

            <div className={s.submit}>
              <div className={s.promo}>
                <Text>У вас есть промо-код?</Text>

                <ArrowDownIcon />
              </div>

              <div className={s.inp}>
                <SmartTextField preset="input" placeholder="Введите код" disabled />

                <Button preset="thirdly" disabled>
                  Применить
                </Button>
              </div>

              <Button
                className="uix-x-button-thirdly uix-x-button-margin-top-medium special"
                disabled={!showcasesForCheckoutCount}
                onClick={() => {
                  checkout(showcasesForCheckout);
                }}
              >
                {`ОФОРМИТЬ ЗАКАЗ ${showcasesForCheckoutCount} ${suffixes.get(brandRule)}`}
              </Button>

              {totalSum >= 50000 && (
                <Text className={s.text}>
                  Отлично! Сумма вашего заказа превышает 50&nbsp;000 рублей. Это значит, что за
                  доставку заплатим мы.
                </Text>
              )}
            </div>
          </div>

          <div className={s.plates}>
            <ProtectionPlate />

            <ContactUsPlate />
          </div>
        </div>
      </div>
    </CommonGuestLayout>
  );
};
