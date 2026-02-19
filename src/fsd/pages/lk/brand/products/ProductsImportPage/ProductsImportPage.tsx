import Link from 'next/link';
import { FC, useCallback, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import { useUploadProductsImportFilesMutation } from '@/fsd/entities/products/store/products-import';
import { CategoriesIcon } from '@/fsd/shared/assets/icons/CategoriesIcon';
import { XLSIcon } from '@/fsd/shared/assets/icons/XLSIcon';
import { ImportModal } from '@/fsd/shared/ui/Modal/ImportModal';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { IUseFormProps, TFormFile, useForm } from '@/uix/forms';

import { ReturnBackButton } from '../../components';

import s from './ProductsImportPage.module.scss';

const formConfig: IUseFormProps = {
  defaultValues: {
    importFile: null
  }
};

export const ProductsImportPage: FC = () => {
  const { controllers } = useForm(formConfig);
  const [uploadProductsImportFiles] = useUploadProductsImportFilesMutation();

  const [modalActive, setModalActive] = useState(false);
  const [isUploadProcessed, setIsUploadProcessed] = useState(false);

  const uploading = useRef(false);

  const handleClickModal = () => {
    setModalActive((modalActive) => !modalActive);
  };

  const handleUploadProductsImportFiles = useCallback(async () => {
    const files = controllers.importFile.value as TFormFile[];

    if (!uploading.current && files && files.length) {
      uploading.current = true;
      setIsUploadProcessed(true);

      try {
        const response = await uploadProductsImportFiles({
          files: files.map((f) => f.file).filter(Boolean) as File[]
        }).unwrap();

        if (response.success) {
          toast.success('Файл успешно загружен');

          controllers.importFile.onChange(null);
        }
      } catch (e) {
        console.error(e);

        toast.error('Ошибка загрузки файла');
      }

      uploading.current = false;
      setIsUploadProcessed(false);
    }
  }, [controllers, uploadProductsImportFiles]);

  return (
    <CommonBrandLayout classNameChildren={s.wrapper}>
      <ReturnBackButton href="/lk/brand" linkText="Панель приборов" heading="Импорт" />

      <div className={s.links}>
        <Link className={`${s.link} ${s.active}`} href="/lk/brand/products/import">
          <Title type="h6">Импорт</Title>
        </Link>

        <Link className={s.link} href="/lk/brand/products/export">
          <Title className={s.disabled} type="h6">
            Экспорт
          </Title>
        </Link>
      </div>

      <div className={s.item}>
        <div className={s.subitem}>
          <Text className={s.title}>
            Здесь мы поможем вам загрузить ваши товары всего за несколько минут с помощью простого
            импорта. <br />
            Скачайте шаблон таблицы для заполнения информации о ваших товарах, изучите его,
            заполните в соответствии с ним и передайте вашему персональному менеджеру. Вот несколько
            важных правил:
          </Text>

          <Title type="h6" className={s.subtitle}>
            Перед импортом убедитесь:
          </Title>

          <ul className={s.ul}>
            <li className={s.theitem}>
              Для новых товаров должны быть заполнены <strong>все обязательные поля</strong>, иначе
              невозможно будет импортировать новые товары (найдите все обязательные поля в файле
              шаблона).
            </li>

            <li className={s.theitem}>
              <strong>Первый лист</strong> в вашем файле — это данные о ваших товарах, и
              единственный лист, который необходимо передать нам.
            </li>

            <li className={s.theitem}>
              Изображения можно импортировать как URL-ссылки. Если у вас есть несколько ссылок на
              изображения для товара, поместите эти{' '}

              <strong>ссылки на изображения в одну ячейку</strong>, разделенные запятой и пробелом
              («,») в том порядке, в котором вы хотите, чтобы изображения отображались на витрине
              магазина.
            </li>

            <li className={s.theitem}>
              Для более стабильного импорта мы предлагаем ограничить импорт до{' '}

              <strong>1500 строк</strong>.
            </li>

            <li className={s.theitem}>
              Обновления товара должны иметь только столбец SKU и столбец с импортированными новыми
              данными.
            </li>
          </ul>

          <Text className={s.titleBottom}>
            Изучите наш файл шаблона для получения всей необходимой информации, там есть инструкция.
          </Text>

          <div className={s.btnWrapper}>
            <Button
              preset="secondary"
              element="a"
              target="_blank"
              href="/assets/docs/products-import-template.xlsx"
            >
              <XLSIcon /> Скачать шаблон
            </Button>

            <Button preset="secondary" onClick={handleClickModal}>
              <CategoriesIcon /> доступные категории
            </Button>
          </div>
        </div>

        <div className={s.rows}>
          <div className={s.row}>
            <Title type="h6">Загрузите файл .csv (UTF-8) или файл Microsoft Excel (.xlsx)</Title>

            <Text className={s.text}>
              Используйте пример «лист товаров», чтобы импортировать товары оптом. Загрузите сюда
              заполненный файл, мы опубликуем его на вашу витрину самостоятельно.
            </Text>

            <div className={s.form}>
              <SimpleFileField
                className={s.fileField}
                preset="defaultImage"
                label="Файл (.csv или .xlsx)"
                accept="EXCEL,CSV"
                controller={controllers.importFile}
              />

              <SimpleFileField
                className={s.fileFieldMob}
                preset="defaultImageMob"
                label="Файл (.csv или .xlsx)"
                controller={controllers.importFile}
              />
            </div>

            <Button
              preset="thirdly"
              className="button-special"
              disabled={!controllers.importFile.value || isUploadProcessed}
              onClick={handleUploadProductsImportFiles}
            >
              ЗАГРУЗИТЬ
            </Button>
          </div>

          <div className={s.row}>
            <Title type="h6">Создайте один продукт</Title>

            <Text className={s.text}>Добавьте товар вручную</Text>

            <Button href="/lk/brand/products/new" className="button-add" preset="thirdlyLink">
              Добавить товар
            </Button>
          </div>
        </div>
      </div>

      <ImportModal opened={modalActive} onClose={handleClickModal} />
    </CommonBrandLayout>
  );
};
