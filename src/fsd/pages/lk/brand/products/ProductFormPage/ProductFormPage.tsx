import { useRouter } from 'next/router';
import { FC, useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import {
  EProductVariantType,
  EPublishType,
  IProductVariantPayloadItem
} from '@/fsd/entities/products/model/types';
import {
  useDeleteProductMutation,
  useGetProductQuery,
  useStoreProductMutation
} from '@/fsd/entities/products/store/products-owned';
import { useGetShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-owned-api';
import { HeartOutlineIcon } from '@/fsd/shared/assets/icons/HeartOutlineIcon';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { DeleteModal } from '@/fsd/shared/ui/Modal/DeleteModal/DeleteModal';
import { StatusBrand } from '@/fsd/widgets/StatusBrand';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { IUseFormProps, TFormFile, TFormValue, isNotEmpty, useForm } from '@/uix/forms';
import { ProductOutlineIcon } from '@/uix/icons/ProductOutlineIcon';
import { getQueryStringParam } from '@/uix/utils/router';

import { ReturnBackButton } from '../../components';
import { ProductDimensions } from './ProductDimensions/ProductDimensions';
import { ProductOptions } from './ProductOptions/ProductOptions';
import { ProductProperties } from './ProductProperties/ProductProperties';
import { ProductRules } from './ProductRules/ProductRules';
import { Public } from './Public/Public';

import s from './ProductFormPage.module.scss';

const formConfig: IUseFormProps = {
  defaultValues: {
    publish_type: EPublishType.NOT_PUBLISHED,
    title: null,
    showcase_id: null,
    description: null,
    gallery: [],
    weight: null,
    length: null,
    width: null,
    height: null,
    diameter: null,
    volume: null,
    unit_price: null,
    vendor_code: null,
    barcode: null,
    quantity: null,
    variants_dimension: null,
    variants_color: null,
    variants_material: null,
    variants_other: null,
    retail_price: null,
    has_variants: false,
    selling_when_out_of_stock: false,
    number_of_boxes: null,
    shipment_time: null,
    start_shipping_future: false,
    start_shipping_future_at: null,
    geo_country_produced_id: null,
    geo_city_produced: null,
    category_id: null,
    values: null
  },
  validators: {
    title: [isNotEmpty({ message: 'Введите название товара' })]
  }
};

interface IVariantSources {
  type: EProductVariantType;
  values: string[];
}

interface IVariantSource {
  type: EProductVariantType;
  value: string;
}

export const ProductFormPage: FC = () => {
  const { refetchCurrentAccount } = useCurrentAccount();
  const router = useRouter();
  const { values, errors, controllers, setValues, resetErrors, setApiErrors } = useForm(formConfig);
  const { data: showcasesData } = useGetShowcasesQuery();
  const [storeProduct] = useStoreProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const uid = getQueryStringParam(router.query, 'uid') ?? '';

  const { data: productData, isFetching } = useGetProductQuery(uid, { skip: !uid });

  const product = productData ? productData.data : null;
  const showcases = showcasesData ? showcasesData.data : [];

  const [variants, setVariants] = useState<IProductVariantPayloadItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  const handleSaveProduct = useCallback(async () => {
    setSaving(true);
    try {
      const response = await storeProduct({
        id: product ? product.id : null,
        publish_type: values.publish_type as string,
        title: values.title as string | null,
        showcase_id: values.showcase_id as string | null,
        description: values.description as string | null,
        gallery: (values.gallery as TFormFile[]).map((f) => f.file).filter(Boolean) as File[],
        weight: values.weight as string | null,
        length: values.length as string | null,
        width: values.width as string | null,
        height: values.height as string | null,
        diameter: values.diameter as string | null,
        volume: values.volume as string | null,
        unit_price: values.unit_price as string | null,
        vendor_code: values.vendor_code as string | null,
        barcode: values.barcode as string | null,
        quantity: values.quantity as string,
        variants_dimension: values.variants_dimension as string | null,
        variants_color: values.variants_color as string | null,
        variants_material: values.variants_material as string | null,
        variants_other: values.variants_other as string | null,
        variants,
        retail_price: values.retail_price as string | null,
        has_variants: values.has_variants === true,
        selling_when_out_of_stock: values.selling_when_out_of_stock === true,
        number_of_boxes: values.number_of_boxes as string | null,
        shipment_time: values.shipment_time as string | null,
        start_shipping_future: values.start_shipping_future === true,
        start_shipping_future_at: values.start_shipping_future_at as string | null,
        geo_country_produced_id: values.geo_country_produced_id as string | null,
        geo_city_produced: values.geo_city_produced as string | null,
        category_id: values.category_id as string | null,
        values: values.values as string[] | null,
        gallery_existed: (values.gallery as TFormFile[])
          .map((f) => (f.file ? null : f.id))
          .filter(Boolean)
          .join(',')
      }).unwrap();

      if (response.success) {
        resetErrors();

        toast.success('Данные сохранены');

        refetchCurrentAccount();

        if (!product) {
          router.push(`/lk/brand/products/${response.data.id}`);
        }
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }

      toast.error('Заполните необходимые данные');

      setSaving(false);
    }

    if (product) {
      setSaving(false);
    }
  }, [
    values,
    variants,
    router,
    product,
    refetchCurrentAccount,
    storeProduct,
    resetErrors,
    setApiErrors
  ]);

  const handleDeleteModalOpen = useCallback(() => {
    setIsDeleteModalVisible(true);
  }, []);

  const handleDeleteModalClose = useCallback(() => {
    setIsDeleteModalVisible(false);
  }, []);

  const handleDeleteProduct = useCallback(async () => {
    if (product) {
      setSaving(true);

      try {
        const response = await deleteProduct(product.id).unwrap();

        if (response.success) {
          toast.success('Товар успешно удален');

          router.push('/lk/brand/products');

          setIsDeleteModalVisible(false);
        }
      } catch (e) {
        console.error(e);

        toast.error('Ошибка удаления');

        setSaving(false);
      }
    }
  }, [product, router, deleteProduct]);

  useEffect(() => {
    const prepare = (v: TFormValue) =>
      typeof v === 'string'
        ? v
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

    const variantsSources: IVariantSources[] = [
      { type: EProductVariantType.size, values: prepare(values.variants_dimension) },
      { type: EProductVariantType.color, values: prepare(values.variants_color) },
      { type: EProductVariantType.material, values: prepare(values.variants_material) },
      { type: EProductVariantType.other, values: prepare(values.variants_other) }
    ].filter((v) => v.values.length > 0);

    setVariants((variants) => {
      if (!variantsSources.length) {
        return [];
      }

      let rawVariantsStack: IVariantSource[][] = [];

      const processor = (values: IVariantSource[], index: number): IVariantSource[][] => {
        const item = variantsSources[index];

        if (!item) {
          return [values];
        }

        let newValues: IVariantSource[][] = [];

        item.values.forEach((v) => {
          newValues = [
            ...newValues,
            ...processor([...values, { type: item.type, value: v }], index + 1)
          ];
        });

        return newValues;
      };

      const item = variantsSources[0];

      item.values.forEach((value) => {
        rawVariantsStack = [...rawVariantsStack, ...processor([{ type: item.type, value }], 1)];
      });

      return rawVariantsStack.map((rawVariants) => {
        const rawVariantsExtended = [...rawVariants];

        [
          EProductVariantType.size,
          EProductVariantType.color,
          EProductVariantType.material,
          EProductVariantType.other
        ].forEach((type) => {
          if (!rawVariantsExtended.find((v) => v.type === type)) {
            rawVariantsExtended.push({ type, value: '' });
          }
        });

        let existed = variants.find((existedVariant) => {
          const rawVariantsHash = rawVariantsExtended
            .map((v) => `${v.type}:${(v.value || '').toLowerCase()}`)
            .sort()
            .join(',');
          const existedVariantHash = [
            `${EProductVariantType.size}:${(existedVariant.size || '').toLowerCase()}`,
            `${EProductVariantType.color}:${(existedVariant.color || '').toLowerCase()}`,
            `${EProductVariantType.material}:${(existedVariant.material || '').toLowerCase()}`,
            `${EProductVariantType.other}:${(existedVariant.other || '').toLowerCase()}`
          ]
            .sort()
            .join(',');

          return rawVariantsHash === existedVariantHash;
        });

        if (!existed) {
          existed = {
            id: '',
            initial_id: `${Date.now()}:${Math.random()}`,
            unit_price: null,
            retail_price: null,
            quantity: null,
            vendor_code: null,
            weight: null,
            length: null,
            width: null,
            height: null,
            diameter: null,
            volume: null,
            size: null,
            color: null,
            material: null,
            other: null,
            is_deleted: false
          };
        } else {
          existed = { ...existed };
        }

        for (const rawVariant of rawVariants) {
          if (rawVariant.type === EProductVariantType.size) {
            existed.size = rawVariant.value;
          } else if (rawVariant.type === EProductVariantType.color) {
            existed.color = rawVariant.value;
          } else if (rawVariant.type === EProductVariantType.material) {
            existed.material = rawVariant.value;
          } else if (rawVariant.type === EProductVariantType.other) {
            existed.other = rawVariant.value;
          }
        }

        return existed;
      });
    });
  }, [
    values.variants_dimension,
    values.variants_color,
    values.variants_material,
    values.variants_other
  ]);

  useEffect(() => {
    if (isFetching) {
      return;
    }

    if (uid && !product) {
      router.push('/lk/brand');
    } else if (product) {
      const getRawVariant = (t: EProductVariantType) =>
        product.variants_raw?.find((v) => v.type === t)?.value || null;

      setValues({
        publish_type: product.publish_type,
        title: product.title,
        showcase_id: product.showcase_id,
        description: product.description,
        gallery: product.gallery,
        weight: product.weight,
        length: product.length,
        width: product.width,
        height: product.height,
        diameter: product.diameter,
        volume: product.volume,
        unit_price: product.unit_price,
        vendor_code: product.vendor_code,
        barcode: product.barcode,
        quantity: product.quantity,
        variants_dimension: getRawVariant(EProductVariantType.size),
        variants_color: getRawVariant(EProductVariantType.color),
        variants_material: getRawVariant(EProductVariantType.material),
        variants_other: getRawVariant(EProductVariantType.other),
        retail_price: product.retail_price,
        has_variants: product.has_variants,
        selling_when_out_of_stock: product.selling_when_out_of_stock,
        number_of_boxes: product.number_of_boxes,
        shipment_time: product.shipment_time,
        start_shipping_future: product.start_shipping_future,
        geo_country_produced_id: product.geo_country_produced_id,
        geo_city_produced: product.geo_city_produced,
        category_id: product.category_id,
        values: product.values
          ? product.values
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        start_shipping_future_at: product.start_shipping_future_at
          ? product.start_shipping_future_at.split('T')[0]
          : null
      });

      setVariants(product.variants || []);
    }
  }, [uid, product, isFetching, router, setValues]);

  useEffect(() => {
    const convert = (v: TFormValue) => {
      if (typeof v === 'string') {
        const trimmed = v.trim();

        if (trimmed.length && trimmed.slice(-1) === ',') {
          return v;
        }

        return v
          .replace(/\s*,\s*/g, ',')
          .split(',')
          .filter(Boolean)
          .join(', ');
      }

      return v;
    };

    ['variants_dimension', 'variants_color', 'variants_material', 'variants_other'].forEach(
      (field) => {
        if (controllers[field].value) {
          const newValue = convert(controllers[field].value);

          if (controllers[field].value !== newValue) {
            controllers[field].onChange(newValue);
          }
        }
      }
    );
  }, [controllers]);

  return (
    <CommonBrandLayout>
      <div className={s.header}>
        <div className={s.header__wrapper}>
          <ReturnBackButton
            className={s.returnBackButton}
            linkText="Товары"
            href="/lk/brand/products"
            heading="Добавить товар"
          />

          {(!product || product.publish_type === EPublishType.NOT_PUBLISHED) && (
            <StatusBrand text="Не опубликован" state="error" />
          )}

          {!!product &&
            (product.publish_type === EPublishType.PUBLIC ||
              product.publish_type === EPublishType.MANUAL_ORDERS) && (
              <StatusBrand text="Опубликован" state="published" />
            )}
        </div>

        {!!product && product.publish_type === EPublishType.PUBLIC && (
          <div className={s.headerMetaInfo}>
            <a
              href={`/lk/brand/showcases/${product.showcase_id}/preview/products/${product.id}`}
              target="_blank"
              className={s.openInShowcaseLink}
            >
              <ProductOutlineIcon />
              Смотреть на витрине
            </a>

            <div className={s.favorites}>
              <HeartOutlineIcon />

              <p>0X В избранном</p>
            </div>
          </div>
        )}
      </div>

      <Public
        controllers={controllers}
        showcases={showcases}
        saving={saving}
        onPublishBtnClick={handleSaveProduct}
      />

      <ProductOptions
        controllers={controllers}
        errors={errors}
        variants={variants}
        onVariantsChange={setVariants}
      />

      <ProductRules controllers={controllers} />

      <ProductDimensions controllers={controllers} />

      <ProductProperties controllers={controllers} />

      <div className={s.form}>
        {!!product && (
          <Button
            className="uix-x-button-primary uix-x-button-cancel"
            disabled={saving}
            onClick={handleDeleteModalOpen}
          >
            УДАЛИТЬ
          </Button>
        )}

        <Button preset="thirdly" onClick={handleSaveProduct} disabled={saving}>
          Сохранить
        </Button>
      </div>

      <DeleteModal
        heading="Удалить товар"
        description="Вы уверены что хотите удалить этот товар? Это действие нельзя отменить"
        opened={isDeleteModalVisible}
        onClose={handleDeleteModalClose}
        onDelete={handleDeleteProduct}
      />
    </CommonBrandLayout>
  );
};
