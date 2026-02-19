import { useRouter } from 'next/router';
import { FC, MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import { EShowcaseStatus } from '@/fsd/entities/showcases/model/types';
import {
  useAddShowcaseCertificateMutation,
  useGetShowcaseQuery,
  usePublishShowcaseMutation,
  useUpdateCommonShopDataMutation,
  useUpdateMediaDataMutation,
  useUpdateShowcaseDataMutation
} from '@/fsd/entities/showcases/store/showcases-owned-api';
import { CopyIcon } from '@/fsd/shared/assets/icons/CopyIcon';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Checkbox } from '@/fsd/shared/ui';
import { Input } from '@/fsd/shared/ui/Input';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { NewShowcaseModal } from '@/fsd/widgets/showcase/NewShowcaseModal/NewShowcaseModal';
import { Button } from '@/uix/components/buttons';
import { DropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { FormGalleryGrid } from '@/uix/components/controls/FormGalleryGrid';
import { RadioButton } from '@/uix/components/controls/RadioButton';
import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';
import { ModalBasic } from '@/uix/components/modals/ModalBasic';
import { TFormFile, isArrayLength, isNotEmpty, isStringLength, useForm } from '@/uix/forms';
import { TFile } from '@/uix/types/files';

import { ReturnBackButton } from '../../components/ReturnBackButton';

import s from './ShowcaseFormPage.module.scss';

const certificateTypeOptions = [
  { label: 'Сертификат происхождения товара', value: 'origin' },
  { label: 'Сертификат безопасности товара или соответствия', value: 'product-safety-compliance' },
  { label: 'Сертификат соответствия', value: 'conformity' },
  { label: 'Декларация о соответствии', value: 'declaration-conformity' },
  { label: 'Отказное письмо', value: 'rejection-letter' },
  { label: 'Другой документ', value: 'other-document' }
];

const formConfig = {
  defaultValues: {
    shop_name: '',
    description: '',
    short_brand_description: '',
    logo: null,
    banner: null,
    miniature: null,
    gallery: null,
    in_promotions: false
  },
  validators: {
    shop_name: [isNotEmpty({ message: 'Укажите название магазина', trim: true })],
    description: [
      isStringLength({
        message: 'Укажите описание (мин: 500 - макс: 2500)',
        trim: true,
        min: 500,
        max: 2500
      })
    ],
    short_brand_description: [
      isStringLength({
        message: 'Укажите краткое описание бренда (макс: 100)',
        trim: true,
        max: 100
      })
    ],
    gallery: [
      isArrayLength({
        message: 'Загрузить фотографии (мин: 3, макс: 8)',
        min: 3,
        max: 8
      })
    ]
  }
};

const certificateFormConfig = {
  defaultValues: {
    certificate_type: null,
    certificate: null,
    number: null,
    valid_from: null,
    valid_to: null,
    all_products: false
  },
  validators: {}
};

export const ShowcaseFormPage: FC = () => {
  const { refetchCurrentAccount } = useCurrentAccount();
  const { values, hasErrors, controllers, setValues, resetErrors, setApiErrors } =
    useForm(formConfig);
  const {
    values: certificateValues,
    controllers: certificateControllers,
    resetForm: resetFormCertificates,
    resetErrors: resetErrorsCertificate,
    setApiErrors: setApiErrorsCertificate
  } = useForm(certificateFormConfig);
  const router = useRouter();
  const [updateCommonShopData] = useUpdateCommonShopDataMutation();
  const [updateMediaData] = useUpdateMediaDataMutation();
  const [updateShowcaseData] = useUpdateShowcaseDataMutation();
  const [addShowcaseCertificate] = useAddShowcaseCertificateMutation();
  const [publishShowcase] = usePublishShowcaseMutation();

  const uid = getQueryStringParam(router.query, 'uid') ?? '0';

  const { data: showcaseData, isFetching } = useGetShowcaseQuery(uid);

  const showcase = showcaseData ? showcaseData.data : null;
  const isInPrePublish = !!showcase && showcase.status === EShowcaseStatus.WAITING_APPROVE;
  const isPublished = !!showcase && showcase.status === EShowcaseStatus.PUBLISHED;

  const [newShowcaseModalVisible, setNewShowcaseModalVisible] = useState(false);
  const [certificatesModalVisible, setCertificatesModalVisible] = useState(false);
  const [certificatesExisted, setCertificatesExisted] = useState<string[]>([]);

  const isInitialLoadedRef = useRef(false);

  const certificates = useMemo(
    () =>
      showcase && showcase.certificates
        ? showcase.certificates
            .filter((c) => certificatesExisted.includes(c.id))
            .map((c) => c.certificate)
        : [],
    [showcase, certificatesExisted]
  );

  const handleCertificatesModalClose = useCallback(() => {
    setCertificatesModalVisible(false);
  }, []);

  const handleCertificatesModalOpen = useCallback(() => {
    setCertificatesModalVisible(true);
    resetFormCertificates();
    resetErrorsCertificate();
  }, [resetFormCertificates, resetErrorsCertificate]);

  const handleCommonShopUpdate = useCallback(async () => {
    try {
      const response = await updateCommonShopData({
        id: uid,
        shop_name: `${values.shop_name || ''}`,
        description: `${values.description || ''}`,
        short_brand_description: `${values.short_brand_description || ''}`
      }).unwrap();

      if (response.success) {
        const showcase = response.data;

        resetErrors();

        toast.success('Данные сохранены');

        refetchCurrentAccount();

        setValues({
          shop_name: showcase.shop_name || '',
          description: showcase.description ?? '',
          short_brand_description: showcase.short_brand_description ?? ''
        });
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }
  }, [
    values,
    uid,
    refetchCurrentAccount,
    updateCommonShopData,
    resetErrors,
    setApiErrors,
    setValues
  ]);

  const handleMediaDataUpdate = useCallback(async () => {
    try {
      const logo = values.logo as TFormFile[] | null;
      const banner = values.banner as TFormFile[] | null;
      const miniature = values.miniature as TFormFile[] | null;
      const response = await updateMediaData({
        id: uid,
        logo: logo && logo.length ? logo[0].file : null,
        banner: banner && banner.length ? banner[0].file : null,
        miniature: miniature && miniature.length ? miniature[0].file : null
      }).unwrap();

      if (response.success) {
        const showcase = response.data;

        resetErrors();

        toast.success('Данные сохранены');

        refetchCurrentAccount();

        setValues({
          logo: showcase.logo_file ? [showcase.logo_file] : null,
          banner: showcase.banner_file ? [showcase.banner_file] : null,
          miniature: showcase.miniature_file ? [showcase.miniature_file] : null
        });
      }
    } catch (e) {
      if (!setApiErrors(e)) {
        console.error(e);
      }
    }
  }, [values, uid, refetchCurrentAccount, updateMediaData, resetErrors, setApiErrors, setValues]);

  const handleShowcaseUpdate = useCallback(
    async (e?: MouseEvent | boolean) => {
      try {
        const gallery: File[] = [];
        const galleryExisted: string[] = [];
        const rawGallery = values.gallery as TFormFile[] | null;
        const logo = values.logo as TFormFile[] | null;
        const banner = values.banner as TFormFile[] | null;
        const miniature = values.miniature as TFormFile[] | null;

        if (rawGallery) {
          rawGallery.forEach((f) => {
            if (f.file) {
              gallery.push(f.file);
            } else {
              galleryExisted.push(f.id);
            }
          });
        }

        const response = await updateShowcaseData({
          id: uid,
          shop_name: `${values.shop_name || ''}`,
          description: `${values.description || ''}`,
          short_brand_description: `${values.short_brand_description || ''}`,
          logo: logo && logo.length ? logo[0].file : null,
          banner: banner && banner.length ? banner[0].file : null,
          miniature: miniature && miniature.length ? miniature[0].file : null,
          gallery,
          galleryExisted,
          certificatesExisted,
          in_promotions: !!values.in_promotions
        }).unwrap();

        if (response.success) {
          const showcase = response.data;

          resetErrors();

          if (e !== false) {
            toast.success('Данные сохранены');
          }

          refetchCurrentAccount();

          setValues({
            shop_name: showcase.shop_name || '',
            description: showcase.description ?? '',
            short_brand_description: showcase.short_brand_description ?? '',
            logo: showcase.logo_file ? [showcase.logo_file] : null,
            banner: showcase.banner_file ? [showcase.banner_file] : null,
            miniature: showcase.miniature_file ? [showcase.miniature_file] : null,
            gallery: showcase.gallery,
            in_promotions: showcase.in_promotions ?? false
          });

          return true;
        } else {
          toast.error('Ошибка сохранения');
        }
      } catch (e) {
        if (!setApiErrors(e)) {
          toast.error('Ошибка сохранения');
          console.error(e);
        }
      }

      return false;
    },
    [
      values,
      uid,
      certificatesExisted,
      refetchCurrentAccount,
      updateShowcaseData,
      resetErrors,
      setApiErrors,
      setValues
    ]
  );

  const handlePublishShowcase = useCallback(async () => {
    try {
      if (await handleShowcaseUpdate(false)) {
        const response = await publishShowcase(uid).unwrap();

        if (response.success) {
          toast.success('Запрос на публикацию витрины отправлен');
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, [uid, publishShowcase, handleShowcaseUpdate]);

  const handleAddCertificate = useCallback(async () => {
    try {
      const certificate = certificateValues.certificate as TFormFile[] | null;
      const response = await addShowcaseCertificate({
        showcase_id: uid,
        certificate_type: certificateValues.certificate_type as string | null,
        certificate: certificate && certificate.length ? certificate[0].file : null,
        number: certificateValues.number as string | null,
        valid_from: certificateValues.valid_from as string | null,
        valid_to: certificateValues.valid_to as string | null,
        all_products: certificateValues.all_products as boolean | null
      }).unwrap();

      if (response.success) {
        resetErrorsCertificate();

        toast.success('Сертификат добавлен');

        setCertificatesModalVisible(false);

        refetchCurrentAccount();

        return;
      }
    } catch (e) {
      if (!setApiErrorsCertificate(e)) {
        console.error(e);
      }
    }
  }, [
    certificateValues,
    uid,
    refetchCurrentAccount,
    addShowcaseCertificate,
    resetErrorsCertificate,
    setApiErrorsCertificate
  ]);

  useEffect(() => {
    if (!isFetching && !showcase) {
      router.push('/lk/brand');
    } else if (showcase && !isInitialLoadedRef.current) {
      setValues({
        shop_name: showcase.shop_name || '',
        description: showcase.description ?? '',
        short_brand_description: showcase.short_brand_description ?? '',
        logo: showcase.logo_file ? [showcase.logo_file] : null,
        banner: showcase.banner_file ? [showcase.banner_file] : null,
        miniature: showcase.miniature_file ? [showcase.miniature_file] : null,
        gallery: showcase.gallery,
        in_promotions: showcase.in_promotions ?? false
      });

      setCertificatesExisted(showcase.certificates ? showcase.certificates.map((c) => c.id) : []);

      isInitialLoadedRef.current = true;
    }
  }, [showcase, isFetching, router, setValues]);

  return (
    <CommonBrandLayout>
      <div className={s.header}>
        <ReturnBackButton linkText="Настройки" heading="Настройки" href="/lk/brand/settings" />

        <Button onClick={() => setNewShowcaseModalVisible(true)} preset="secondary">
          НОВАЯ ВИТРИНА
        </Button>
      </div>

      <div className={s.showcase_basics__section}>
        <div>
          <Title className={s.section__header} type="h5">
            Основы витрины
          </Title>

          <p className={s.text}>
            Предоставьте нам основной контент и медиафайлы, необходимые для публикации вашей
            витрины.
          </p>
        </div>

        <div className={s.nameOfShop_row}>
          <div className={s.nameOfShop_row__wrapper_header}>
            <Title type="h5">Название магазина</Title>

            {!!showcase && (
              <Button
                preset="secondarySm"
                element="a"
                href={`/lk/brand/showcases/${showcase.id}/preview`}
                target="_blank"
              >
                ПОСМОТРЕТЬ ВИТРИНУ
              </Button>
            )}
          </div>

          <div className={s.nameOfShop_row__content}>
            <SmartTextField
              label="Название*"
              placeholder="Введите название бренда для вашей витрины"
              preset="input"
              controller={controllers.shop_name}
              disabled={isInPrePublish}
            />

            <SmartTextField
              label="Описание (мин: 500 - макс: 2500)"
              preset="textarea"
              type="textarea"
              controller={controllers.description}
              maxAvailableSymbols={2500}
              showSymbolsLength="trim"
              disabled={isInPrePublish}
            />

            <SmartTextField
              label="Краткое описание бренда (макс: 100)"
              preset="textareaSm"
              type="textarea"
              controller={controllers.short_brand_description}
              maxAvailableSymbols={100}
              showSymbolsLength="trim"
              disabled={isInPrePublish}
            />

            <div className={s.buttonRow}>
              <Button preset="thirdly" disabled={isInPrePublish} onClick={handleCommonShopUpdate}>
                ОБНОВИТЬ
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <div>
          <Title className={s.section__header} type="h5">
            Медиа вашей витрины
          </Title>

          <p className={s.text}>
            Здесь вы можете загрузить свой логотип, баннер и миниатюру, которые будут отображаться
            на THE MONO. Обязательно ознакомьтесь с нашими требованиями к медиафайлам при создании и
            загрузке медиафайлов. Их необходимо установить до того как ваша витрина сможет начать
            работу.
          </p>
        </div>

        <div className={s.yourMedia_row}>
          <Button preset="secondarySmLink" disabled href="#">
            ознакомиться с нашими требованиями к контенту
          </Button>

          <SimpleFileField
            preset="defaultImage"
            className={s.defaultImage}
            label="Логотип*"
            placeholder="Добавьте логотип"
            helpText="Минимальный размер 400x400"
            controller={controllers.logo}
            disabled={isInPrePublish}
          />

          <SimpleFileField
            preset="defaultImageMob"
            className={s.defaultImageMob}
            label="Логотип*"
            placeholder="Добавьте логотип"
            helpText="Минимальный размер 400x400"
            controller={controllers.logo}
            disabled={isInPrePublish}
          />

          <SimpleFileField
            preset="defaultImage"
            className={s.defaultImage}
            label="Баннер*"
            placeholder="Добавьте баннер в шапку витрины"
            helpText="Минимальный размер 1350x270"
            controller={controllers.banner}
            disabled={isInPrePublish}
          />

          <SimpleFileField
            preset="defaultImageMob"
            className={s.defaultImageMob}
            label="Баннер*"
            placeholder="Добавьте баннер в шапку витрины"
            helpText="Минимальный размер 1350x270"
            controller={controllers.banner}
            disabled={isInPrePublish}
          />

          <SimpleFileField
            className={s.defaultImage}
            preset="defaultImage"
            label="Миниатюра"
            placeholder="Добавьте миниатюру"
            helpText="Минимальный размер 400x400"
            controller={controllers.miniature}
            disabled={isInPrePublish}
          />

          <SimpleFileField
            preset="defaultImageMob"
            className={s.defaultImageMob}
            label="Миниатюра"
            placeholder="Добавьте миниатюру"
            helpText="Минимальный размер 400x400"
            controller={controllers.miniature}
            disabled={isInPrePublish}
          />

          <div className={s.buttonRowBorder}>
            <Button preset="thirdly" disabled={isInPrePublish} onClick={handleMediaDataUpdate}>
              Сохранить
            </Button>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <div>
          <Title className={s.section__header} type="h5">
            Сертификаты и документация
          </Title>

          <p className={s.text}>
            Есть ли у вас какие-либо сертификаты или документы, необходимые для продажи ваших
            товаров?
          </p>

          <p className={s.text}>
            Если да, пожалуйста, загрузите эти документы здесь. Вы можете выбрать, должно ли это
            применяться ко всему каталогу или только к избранным товарам.
          </p>

          <p className={s.text}>После загрузки ваши документы будут проверены на подлинность.</p>

          <p className={s.text}>
            После утверждения розничные продавцы смогут увидеть эту сертификацию на вашей витрине.
          </p>
        </div>

        <div className={s.documentation_row}>
          <div className={s.documentation_row__wrapper_header}>
            <Title type="h5">Сертификаты и документация</Title>

            <Button
              className="uix-x-button-secondary uix-x-button-size-m"
              disabled={isInPrePublish}
              onClick={handleCertificatesModalOpen}
            >
              добавить сертификат
            </Button>
          </div>

          <div className={s.certificatesInner}>
            {certificates.length ? (
              <FormGalleryGrid
                preset="default"
                value={certificates}
                disabled={isInPrePublish}
                onChange={(existed) => {
                  if (showcase && showcase.certificates) {
                    const filesIds = (existed as TFile[]).map((f) => f.id);

                    setCertificatesExisted(
                      showcase.certificates
                        .filter((c) => filesIds.includes(c.certificate.id))
                        .map((c) => c.id)
                    );
                  }
                }}
              />
            ) : (
              <div className={s.emptyCertificates}>
                <div />

                <div />

                <div />

                <div />
              </div>
            )}
          </div>

          <ModalBasic
            preset="default"
            className={s.certificateModal}
            heading="Загрузить новый сертификат"
            visible={certificatesModalVisible}
            onClose={handleCertificatesModalClose}
          >
            <DropdownSimple
              preset="default"
              label="Выберите сертификат*"
              placeholder="Выберите вариант"
              controller={certificateControllers.certificate_type}
              options={certificateTypeOptions}
            />

            <SimpleFileField
              preset="defaultImage"
              label="Вложение сертификата*"
              placeholder="Добавьте скан сертификата"
              controller={certificateControllers.certificate}
            />

            <SmartTextField
              label="Номер сертификата*"
              placeholder="Введите номер сертификата"
              preset="input"
              controller={certificateControllers.number}
            />

            <SmartTextField
              label="Действует с*"
              placeholder="Введите срок действия сертификата"
              preset="input"
              type="date"
              controller={certificateControllers.valid_from}
            />

            <SmartTextField
              label="Действует До*"
              placeholder="Введите срок действия сертификата"
              preset="input"
              type="date"
              controller={certificateControllers.valid_to}
            />

            <Checkbox
              label="Сертификат распространяется на все товары"
              formProps={certificateControllers.all_products}
            />

            <div className={s.certificateModal__buttons}>
              <Button preset="secondary" onClick={handleCertificatesModalClose}>
                отмена
              </Button>

              <Button preset="thirdly" onClick={handleAddCertificate}>
                добавить
              </Button>
            </div>
          </ModalBasic>
        </div>
      </div>

      <div className={s.section} style={{ display: 'none' }}>
        <div>
          <Title className={s.section__header} type="h5">
            Вручную отправлять электронные письма или рекламировать свою личную страницу приглашения
          </Title>

          <p className={s.text}>
            Скопируйте ссылку, вручную отправьте ее своим продавцам и разместите на своем веб-сайте
            (например, за кнопкой).
          </p>
        </div>

        <div className={s.sellersInvitation_row}>
          <Title type="h5">
            Пригласите розничных продавцов через вашу личную ссылку для отслеживания
          </Title>

          <p className={s.text_sellersInvitation}>
            Вы можете отправить продавцам элетронное письмо или рекламировать THE MONO на своем
            веб-сайте, включив ссылку ниже. По этой ссылке вашим продавцам будет предложено
            зарегистрироваться в THE MONO, и они будут размещены непосредственно в вашей CRM.
          </p>

          <form className={s.form}>
            <Input
              placeholder="https://www.orderchamp.com/store/ooo-yar-marka/signup"
              label="Логотип*"
              className={s.input}
            />

            <Button className="uix-x-button-thirdly">
              <CopyIcon />
              КОПИРОВАТЬ
            </Button>
          </form>

          <Button className="uix-x-button-secondary uix-x-button-size-m">
            ПОСМОТРЕТЬ ЛИЧНУЮ СТРАНИЦУ ПРИГЛАШЕНИЯ
          </Button>
        </div>
      </div>

      <div className={s.section}>
        <div>
          <Title className={s.section__header} type="h5">
            Карусель фотографий
          </Title>

          <p className={s.text}>
            Добавьте фотографии, отражающие концепцию вашего бренда. Они будут отображаться на
            странице «О бренде». Требуется как минимум 3 фотографии и максимум 8 фотографий с
            минимальной высотой или шириной 870 пискелей.
          </p>
        </div>

        <div className={s.photoCarousel_row}>
          <FormGalleryGrid
            preset="default"
            controller={controllers.gallery}
            disabled={isInPrePublish}
          />

          <SimpleFileField
            className={s.defaultImage}
            preset="defaultImage"
            label="Загрузить фотографии (мин: 3, макс: 8)*"
            placeholder="Добавьте фотографии"
            helpText="Минимальный размер 400x400"
            controller={controllers.gallery}
            multiple
            disabled={isInPrePublish}
          />

          <SimpleFileField
            className={s.defaultImageMob}
            preset="defaultImageMob"
            label="Загрузить фотографии (мин: 3, макс: 8)*"
            placeholder="Добавьте фотографии"
            helpText="Минимальный размер 400x400"
            controller={controllers.gallery}
            multiple
            disabled={isInPrePublish}
          />

          <p className={s.text_photoCarousel}>
            Вы можете выбрать несколько изображений одновременно, используея Ctrl/Cmd + клик
          </p>
        </div>
      </div>

      <div className={s.section} style={{ display: 'none' }}>
        <div>
          <Title className={s.section__header} type="h5">
            Вручную отправляйте электронные письма или рекламируйте свою личную страницу приглашения
          </Title>

          <p className={s.text}>
            Скопируйте ссылку, вручную отправьте ее своим коллегам или разместите на своем
            веб-сайте.
          </p>
        </div>

        <div className={s.photoCarousel_row}>
          <h6 className={s.heading}>
            Пригласите розничных продавцов через вашу личную ссылку для отслеживания
          </h6>

          <p className={s.subheading}>
            Вы можете отправить продавцам элетронное письмо или рекламировать THE MONO на своем
            веб-сайте, добавив ссылку ниже. По этой ссылке вашим продавцам будет предложено
            зарегистрироваться на THE MONO, и они будет размещены непосредственно в вашей CRM.
          </p>

          <div className={s.emailRow}>
            <SmartTextField
              placeholder="https://www.themono.ru/store/ooo-yar-marka/signup"
              preset="input"
              value="https://www.themono.ru/store/ooo-yar-marka/signup"
              className="disabled--input"
            />

            <Button
              preset="secondary"
              onClick={() =>
                navigator.clipboard.writeText('https://www.themono.ru/store/ooo-yar-marka/signup')
              }
            >
              <CopyIcon /> копировать
            </Button>
          </div>

          <Button
            preset="secondaryLink"
            href="/lk/buyer/showcase/welcome"
            className="uix-x-button-size-m"
          >
            станет доступно в скором времени
          </Button>
        </div>
      </div>

      <div className={s.section}>
        <div>
          <Title className={s.section__header} type="h5">
            Выгодные предложения
          </Title>

          <div className={s.text}>
            Сделайте свою новую витрину максимально заметной и начните запуск со скидкой 20%. Больше
            информации.
            <ul className={s.subtext}>
              <li>10% финансируется вами</li>

              <li>10% финансируется THE MONO*</li>
            </ul>
          </div>
        </div>

        <div className={s.hotDeals_row}>
          <p>Участвуйте в акциях*</p>

          <div className={s.checkbox__wrapper}>
            <RadioButton
              preset="default"
              label="Да, я хочу участвовать"
              value={true}
              controller={controllers.in_promotions}
              disabled={isInPrePublish}
            />

            <RadioButton
              preset="default"
              label="Нет, я не хочу участвовать"
              value={false}
              controller={controllers.in_promotions}
              disabled={isInPrePublish}
            />
          </div>
        </div>
      </div>

      <div className={s.btn__form}>
        <Button
          preset="secondary"
          disabled={isInPrePublish || isPublished}
          onClick={handlePublishShowcase}
        >
          Опубликовать
        </Button>

        <Button
          preset="thirdly"
          disabled={hasErrors || isInPrePublish}
          onClick={handleShowcaseUpdate}
        >
          ОБНОВИТЬ
        </Button>
      </div>

      <NewShowcaseModal
        opened={newShowcaseModalVisible}
        onClose={(showcase) => {
          setNewShowcaseModalVisible(false);

          if (showcase) {
            router.push(`/lk/brand/showcases/${showcase.id}`);
          }
        }}
      />
    </CommonBrandLayout>
  );
};
