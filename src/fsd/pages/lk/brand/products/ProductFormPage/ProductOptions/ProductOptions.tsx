import { FC, useState } from 'react';

import { getVariantMargin, variantPropsToString } from '@/fsd/entities/products/helpers/variants';
import { IProductVariantPayloadItem } from '@/fsd/entities/products/model/types';
import { PencilIcon } from '@/fsd/shared/assets/icons/PencilIcon';
import { TrashIcon } from '@/fsd/shared/assets/icons/TrashIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { AddProductVariantsModal } from '@/fsd/shared/ui/Modal/AddProductVariantsModal';
import { DeleteModal } from '@/fsd/shared/ui/Modal/DeleteModal/DeleteModal';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';
import { RadioButton } from '@/uix/components/controls/RadioButton';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { TFormControllers } from '@/uix/forms/types';
import { PlusOutlineIcon } from '@/uix/icons/PlusOutlineIcon';
import { TErrorsBag } from '@/uix/utils/errors';

import s from './ProductOptions.module.scss';

interface IProps {
  controllers: TFormControllers;
  errors: TErrorsBag;
  variants: IProductVariantPayloadItem[];
  onVariantsChange: (variants: IProductVariantPayloadItem[]) => void;
}

export const ProductOptions: FC<IProps> = ({ controllers, errors, variants, onVariantsChange }) => {
  const [editedVariant, setEditedVariant] = useState<IProductVariantPayloadItem | null>(null);
  const [deletedVariantId, setDeletedVariantId] = useState<string | null>(null);

  return (
    <section className={s.section}>
      <div className={s.header}>
        <Title type="h5">Детали продукта и варианты</Title>

        <p className={s.text}>Создайте варианты продукта в зависимости от размера, цвета и т.д.</p>
      </div>

      <div className={s.table}>
        <div className={s.checkbox__content}>
          <RadioButton
            preset="default"
            label="Этот товар не имеет вариантов"
            value={false}
            controller={controllers.has_variants}
          />

          <RadioButton
            preset="default"
            label="Этот товар имеет варианты"
            value={true}
            controller={controllers.has_variants}
          />
        </div>

        {controllers.has_variants.value ? (
          <div className={s.columns}>
            <div className={s.row}>
              <p>Выберите характеристики варианта:</p>

              <div className={s.subRow}>
                <p className={s.subtitle}>Размер</p>

                <SmartTextField
                  placeholder="S, M, L, XL"
                  preset="input"
                  controller={controllers.variants_dimension}
                  error={errors.variants}
                />
              </div>
            </div>

            <div className={s.row}>
              <p>Выберите характеристики варианта:</p>

              <div className={s.subRow}>
                <p className={s.subtitle}>Цвет</p>

                <SmartTextField
                  placeholder="синий, красный, черный, белый"
                  preset="input"
                  controller={controllers.variants_color}
                  error={errors.variants}
                />
              </div>
            </div>

            <div className={s.row}>
              <p>Выберите характеристики варианта:</p>

              <div className={s.subRow}>
                <p className={s.subtitle}>Материал</p>

                <SmartTextField
                  placeholder="хлопок, лен, синтетика, кожа"
                  preset="input"
                  controller={controllers.variants_material}
                  error={errors.variants}
                />
              </div>
            </div>

            <div className={s.row}>
              <p>Выберите характеристики варианта:</p>

              <div className={s.subRow}>
                <p className={s.subtitle}>Другое</p>

                <SmartTextField
                  placeholder="хлопок, лен, синтетика, кожа"
                  preset="input"
                  controller={controllers.variants_other}
                  error={errors.variants}
                />
              </div>
            </div>

            <div className={s.addVariantBtn}>
              <PlusOutlineIcon />

              <div>Добавить другой вариант</div>
            </div>
          </div>
        ) : (
          <>
            <div className={s.input__wrapper}>
              <SmartTextField
                label="Цена за единицу товара*"
                placeholder="0"
                preset="input"
                controller={controllers.unit_price}
              />

              <SmartTextField
                label="Рекомендуемая розничная цена*"
                placeholder="0"
                preset="input"
                controller={controllers.retail_price}
              />
            </div>

            <div className={s.input__wrapper}>
              <SmartTextField
                label="Артикул*"
                placeholder="0"
                preset="input"
                controller={controllers.vendor_code}
              />

              <SmartTextField
                label="Штрих-код/EAN"
                placeholder="0"
                preset="input"
                controller={controllers.barcode}
              />
            </div>

            <div className={s.input__wrapper}>
              <SmartTextField
                label="Количество*"
                placeholder="0"
                preset="input"
                controller={controllers.quantity}
              />
            </div>
          </>
        )}

        <Checkbox
          size="sm"
          label="Продолжать продавать, если нет в наличии"
          checked={!!controllers.selling_when_out_of_stock.value}
          onChange={(e) => {
            controllers.selling_when_out_of_stock.onChange(e.target.value);
          }}
        />

        {!!controllers.has_variants.value && (
          <>
            <div className={s.table_variant}>
              <div className={s.header}>
                <p className={s.variant}>Вариант</p>

                <p className={s.unit_price}>Цена, руб</p>

                <p className={s.retail_price}>Рекомендуемая розничная цена, руб</p>

                <p className={s.qty}>Кол-во, шт</p>

                <p className={s.vendor}>Артикул</p>
              </div>

              {variants
                .filter((v) => !v.is_deleted)
                .map((v) => (
                  <div className={s.content} key={v.id || v.initial_id}>
                    <p className={s.variant}>{variantPropsToString(v, ', ')}</p>

                    <div className={s.unit_price}>
                      <SmartTextField
                        placeholder="0"
                        preset="inputSm"
                        type="number"
                        hideNumberArrows
                        value={v.unit_price}
                        onChange={(value) => {
                          onVariantsChange(
                            variants.map((variant) => ({
                              ...variant,
                              unit_price:
                                v.initial_id === variant.initial_id
                                  ? (value as number | null) || null
                                  : variant.unit_price
                            }))
                          );
                        }}
                      />
                    </div>

                    <div className={s.retail_price}>
                      <SmartTextField
                        placeholder="0"
                        preset="inputSm"
                        type="number"
                        hideNumberArrows
                        value={v.retail_price}
                        onChange={(value) => {
                          onVariantsChange(
                            variants.map((variant) => ({
                              ...variant,
                              retail_price:
                                v.initial_id === variant.initial_id
                                  ? (value as number | null) || null
                                  : variant.retail_price
                            }))
                          );
                        }}
                      />

                      <p className={s.cf_margin}>КФ маржи: {getVariantMargin(v) ?? '-'}</p>
                    </div>

                    <div className={s.qty}>
                      <SmartTextField
                        placeholder="0"
                        preset="inputSm"
                        type="number"
                        hideNumberArrows
                        value={v.quantity}
                        onChange={(value) => {
                          onVariantsChange(
                            variants.map((variant) => ({
                              ...variant,
                              quantity:
                                v.initial_id === variant.initial_id
                                  ? (value as number | null) || 0
                                  : variant.quantity
                            }))
                          );
                        }}
                      />
                    </div>

                    <div className={s.vendor}>
                      <SmartTextField
                        preset="inputSm"
                        value={v.vendor_code}
                        onChange={(value) => {
                          onVariantsChange(
                            variants.map((variant) => ({
                              ...variant,
                              vendor_code:
                                v.initial_id === variant.initial_id
                                  ? value
                                    ? value + ''
                                    : null
                                  : variant.vendor_code
                            }))
                          );
                        }}
                      />
                    </div>

                    <div className={s.icons}>
                      <PencilIcon onClick={() => setEditedVariant(v)} />

                      <TrashIcon onClick={() => setDeletedVariantId(v.initial_id)} />
                    </div>
                  </div>
                ))}
            </div>

            <div className={s.mobileVariant}>
              {variants.map((v) => (
                <div className={s.item} key={v.id || v.initial_id}>
                  <h6>Вариант</h6>

                  <p>{variantPropsToString(v, ', ')}</p>

                  <div className={s.mobileRow}>
                    <h6>Цена, руб</h6>

                    <SmartTextField
                      placeholder="0"
                      preset="inputSm"
                      type="number"
                      hideNumberArrows
                      value={v.unit_price}
                      onChange={(value) => {
                        onVariantsChange(
                          variants.map((variant) => {
                            if (v.initial_id === variant.initial_id) {
                              variant.unit_price = (value as number | null) || null;
                            }

                            return variant;
                          })
                        );
                      }}
                    />

                    <h6>Артикул</h6>

                    <SmartTextField
                      preset="inputSm"
                      value={v.vendor_code}
                      onChange={(value) => {
                        onVariantsChange(
                          variants.map((variant) => {
                            if (v.initial_id === variant.initial_id) {
                              variant.vendor_code = value ? value + '' : null;
                            }

                            return variant;
                          })
                        );
                      }}
                    />
                  </div>

                  <div className={s.mobileRow}>
                    <h6>Рекомендуемая производителем розничная цена, руб</h6>

                    <SmartTextField
                      placeholder="0"
                      preset="inputSm"
                      type="number"
                      hideNumberArrows
                      value={v.retail_price}
                      onChange={(value) => {
                        onVariantsChange(
                          variants.map((variant) => {
                            if (v.initial_id === variant.initial_id) {
                              variant.retail_price = (value as number | null) || null;
                            }

                            return variant;
                          })
                        );
                      }}
                    />

                    <p className={s.margin}>КФ маржи: {getVariantMargin(v) ?? '-'}</p>
                  </div>

                  <div className={s.mobileRow}>
                    <h6>Кол-во, шт</h6>

                    <SmartTextField
                      placeholder="0"
                      preset="inputSm"
                      type="number"
                      hideNumberArrows
                      value={v.quantity}
                      onChange={(value) => {
                        onVariantsChange(
                          variants.map((variant) => {
                            if (v.initial_id === variant.initial_id) {
                              variant.quantity = (value as number | null) || 0;
                            }

                            return variant;
                          })
                        );
                      }}
                    />
                  </div>

                  <div className={s.btns}>
                    <Button onClick={() => setEditedVariant(v)} preset="secondarySm">
                      редактировать
                    </Button>

                    <TrashIcon onClick={() => setDeletedVariantId(v.initial_id)} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <AddProductVariantsModal
          variant={editedVariant}
          onClose={() => setEditedVariant(null)}
          onSave={({ weight, length, width, height, diameter, volume }) => {
            if (editedVariant) {
              const id = editedVariant.initial_id;

              onVariantsChange(
                variants.map((variant) =>
                  id === variant.initial_id
                    ? { ...variant, weight, length, width, height, diameter, volume }
                    : variant
                )
              );

              setEditedVariant(null);
            }
          }}
        />

        <DeleteModal
          opened={!!deletedVariantId}
          onClose={() => setDeletedVariantId(null)}
          onDelete={() => {
            onVariantsChange(
              variants.map((variant) => {
                if (deletedVariantId === variant.initial_id) {
                  variant.is_deleted = true;
                }

                return variant;
              })
            );

            setDeletedVariantId(null);
          }}
        />
      </div>
    </section>
  );
};
