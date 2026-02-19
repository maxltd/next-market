import { FC } from 'react';

import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { useGetPopularShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { BrandCard } from '@/fsd/widgets/ProductCards/BrandCard';

import s from './BrandSelection.module.scss';

interface IProps {
  showcases: IShowcasePublic[];
  isLoading: boolean;
}

export const BrandSelection: FC<IProps> = ({ showcases, isLoading }) => {
  const { data: popularShowcasesData } = useGetPopularShowcasesQuery(6, {
    skip: isLoading || !!showcases.length
  });

  if (!isLoading && !showcases.length) {
    return (
      <section>
        <div className={s.emptyNotify}>
          В настоящее время бренды занимаются оформлением своих витрин и совсем{' '}

          <strong>скоро станут доступны</strong> к просмотру.

          <br />
          Мы пришлем вам уведомление!
        </div>

        <div className={s.wrapper}>
          {(popularShowcasesData ? popularShowcasesData.data : []).map((showcase) => (
            <div className={s.cardWrapper} key={showcase.id}>
              <BrandCard
                title={showcase.shop_name}
                image={showcase.logo_file?.path}
                href={`/brands/${showcase.id}`}
                rating="4.9"
                minOrderSum={showcase.min_order_sum}
                productsCount={showcase.published_products_count}
                isBluredLight
              />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={s.section}>
      <div className={s.wrapper}>
        {showcases.map((showcase) => (
          <div className={s.cardWrapper} key={showcase.id}>
            <BrandCard
              title={showcase.shop_name}
              image={showcase.logo_file?.path}
              href={`/brands/${showcase.id}`}
              rating="4.9"
              minOrderSum={showcase.min_order_sum}
              productsCount={showcase.published_products_count}
            />
          </div>
        ))}

        <div className={s.cardWrapper} />

        <div className={s.cardWrapper} />

        <div className={s.cardWrapper} />
      </div>
    </section>
  );
};
