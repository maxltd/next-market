import { FC, useEffect, useMemo, useState } from 'react';

import { useGetCountriesQuery } from '@/fsd/entities/geo/store';
import { IProductOwned, IProductPublic } from '@/fsd/entities/products/model/types';
import { ArrowTopIcon } from '@/fsd/pages/BrandPages/BrandAuthorizedUser/icons/ArrowTopIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';

import { CharacteristicsTable } from './CharacteristicsTable';
import s from './ProductCharacteristics.module.scss';

interface IProps {
  product: IProductOwned | IProductPublic;
}

export const ProductCharacteristics: FC<IProps> = ({ product }) => {
  const { data: countriesData } = useGetCountriesQuery(null, {
    skip: !product.geo_country_produced_id
  });

  const [isAccordionOptionsVisible, setIsAccordionOptionsVisible] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);

  const country = useMemo(
    () =>
      countriesData && product.geo_country_produced_id
        ? countriesData.items.find((c) => c.id === product.geo_country_produced_id)
        : null,
    [countriesData, product]
  );

  const variant = useMemo(() => {
    const variants = product.variants || [];

    if (!product.has_variants) {
      return variants.find((v) => v.is_primary) || null;
    }

    const variant = selectedVariant ? variants.find((v) => v.id === selectedVariant) : null;

    return variant || variants[0] || null;
  }, [product, selectedVariant]);

  useEffect(() => {
    if (!selectedVariant && product.variants) {
      const variants = product.variants.filter((v) =>
        product.has_variants ? !v.is_primary : v.is_primary
      );

      setSelectedVariant(variants[0].id || null);
    }
  }, [selectedVariant, product]);

  return (
    <div className={s.wrapper}>
      <Title
        className={s.header__product}
        type="h4"
        onClick={() => setIsAccordionOptionsVisible(!isAccordionOptionsVisible)}
      >
        Характеристики товара
        <ArrowTopIcon className={isAccordionOptionsVisible ? '' : s.arrowIcon} />
      </Title>

      {isAccordionOptionsVisible && (
        <>
          {product.has_variants && (
            <div className={s.selectWrapper}>
              <DropdownSimple
                preset="default"
                placeholder="НАЗВАНИЕ ТОВАРА, РАЗМЕР"
                value={selectedVariant}
                options={
                  product.variants
                    ?.filter((v) => !v.is_primary)
                    .map((v) => ({
                      label: [v.size, v.color, v.material, v.other].filter(Boolean).join(' - '),
                      value: v.id
                    })) || []
                }
                onChange={(value) => {
                  setSelectedVariant(value as string);
                }}
              />
            </div>
          )}

          <CharacteristicsTable country={country?.name} variant={variant} />
        </>
      )}
    </div>
  );
};
