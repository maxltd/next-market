import { useClickOutside } from '@mantine/hooks';
import Link from 'next/link';
import { FC, useEffect, useRef, useState } from 'react';

import { useGetShortCartQuery } from '@/fsd/entities/orders/store/cart.api';
import { PopUpCard } from '@/fsd/pages/ProductPage/components/PopUpCard/PopUpCard';
import { BasketIcon } from '@/fsd/shared/assets/icons/BasketIcon';

import s from '../../HeaderBuyer.module.scss';

export const Basket: FC = () => {
  const { data: cartData } = useGetShortCartQuery();

  const [opened, setOpened] = useState<boolean>(false);

  const ref = useClickOutside(() => setOpened(false));

  const cartShowcasesRef = useRef<string[] | null>(null);

  const cart = cartData ? cartData.data : null;

  useEffect(() => {
    if (cartData && cartData.data) {
      const showcases = cartShowcasesRef.current;

      if (showcases) {
        cartData.data.showcases.forEach((s) => {
          if (!showcases.includes(s.id)) {
            showcases.push(s.id);
            setOpened(true);
          }
        });

        cartShowcasesRef.current = showcases;
      } else {
        cartShowcasesRef.current = Array.from(new Set(cartData.data.showcases.map((s) => s.id)));
      }
    }
  }, [cartData]);

  return (
    <>
      <Link
        href="/lk/buyer/cart"
        onClick={(e) => {
          e.preventDefault();
          setOpened(!opened);
        }}
      >
        <BasketIcon />
      </Link>

      <PopUpCard componentRef={ref} cart={cart} opened={opened} className={s.cart} />
    </>
  );
};
