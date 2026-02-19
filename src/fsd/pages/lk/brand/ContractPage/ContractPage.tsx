import dayjs from 'dayjs';
import { FC, useCallback, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import {
  useStoreContractFormMutation,
  useUploadContractMutation
} from '@/fsd/entities/brands/store/brand-contract.api';
import { IFile } from '@/fsd/entities/files/model/types';
import { BASE_API_URL } from '@/fsd/shared/configs/domains';
import { TValidationMappedErrors, extractSyntheticErrorFromApi } from '@/fsd/shared/helpers/errors';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { Input } from '@/fsd/shared/ui/Input';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../components';
import { CompleteSteps } from '../components/CompleteSteps';
import { DropZone } from '../components/DropZone/DropZone';

import s from './ContractPage.module.scss';

const emptyContractFiles: IFile[] = [];

export const ContractPage: FC = () => {
  const [storeContractForm] = useStoreContractFormMutation();
  const [uploadContract] = useUploadContractMutation();
  const { accessToken, accountBrand, brandContractFile, user, refetchCurrentAccount } =
    useCurrentAccount();

  const uploadedFiles = brandContractFile ? [brandContractFile] : emptyContractFiles;

  const isPdfDownloading = useRef(false);
  const isFormSaving = useRef(false);

  const [pdfDownloadProcessing, setPdfDownloadProcessing] = useState(false);
  const [formSavingProcessing, setFormSavingProcessing] = useState(false);
  const [emailForAccounting, setEmailForAccounting] = useState(
    () => accountBrand?.email_for_accounting ?? ''
  );
  const [contractFileId, setContractFileId] = useState(
    () => accountBrand?.last_contract_file_id ?? null
  );
  const [errors, setErrors] = useState<TValidationMappedErrors>({});

  const handleDownloadPdfClick = useCallback(() => {
    if (!isPdfDownloading.current && accessToken) {
      isPdfDownloading.current = true;
      setPdfDownloadProcessing(true);

      fetch(`${BASE_API_URL}/brand/contract?v=${Date.now()}`, {
        headers: {
          authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      })
        .then((response) => {
          if (response.status === 200) {
            response.blob().then((blob) => {
              const link = document.createElement('a');
              const url = URL.createObjectURL(blob);
              const match = response.headers.get('Content-Disposition')?.match(/filename="([^"]+)/);

              link.setAttribute('href', url);
              link.setAttribute('download', match ? match[1] : 'the-mono-contract.pdf');

              link.style.visibility = 'hidden';

              document.body.appendChild(link);

              link.click();

              document.body.removeChild(link);

              isPdfDownloading.current = false;
              setPdfDownloadProcessing(false);
            });
          } else {
            isPdfDownloading.current = false;
            setPdfDownloadProcessing(false);
          }
        })
        .catch(() => {
          isPdfDownloading.current = false;
          setPdfDownloadProcessing(false);
        });
    }
  }, [accessToken]);

  const handleStoreForm = useCallback(async () => {
    if (!isFormSaving.current) {
      isFormSaving.current = true;
      setFormSavingProcessing(true);

      try {
        const response = await storeContractForm({
          email_for_accounting: emailForAccounting,
          contract_file_id: contractFileId
        }).unwrap();

        if (response.success) {
          setErrors({});

          toast.success('Данные сохранены');

          refetchCurrentAccount();
        }
      } catch (e) {
        const errors = extractSyntheticErrorFromApi(e);

        if (errors) {
          setErrors(errors.details || {});
        } else {
          console.error(e);
        }
      }

      isFormSaving.current = false;
      setFormSavingProcessing(false);
    }
  }, [emailForAccounting, contractFileId, storeContractForm, refetchCurrentAccount]);

  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <ReturnBackButton linkText="Назад" heading="Аккаунт THE MONO" href="/lk/brand" />

      <div className={s.columns}>
        <div className={s.column}>
          <h6 className={s.title}>Ваши данные</h6>

          <p>
            Если вам нужна дополнительная помощь, посетите наш справочный центр. Там вы сможете
            найти ответы на любой вопрос.
          </p>

          <h6 className={s.title}>Оплата</h6>

          <p>
            0% комиссия до 20 ноября 2023 года; <br />

            25% комиссия за первый заказ; <br />
            15% комиссия за повторный заказ;

            <br />
            Удерживается из еженедельных выплат.
          </p>

          <h6 className={s.title}>Продолжительность</h6>

          {!!user && (
            <p>
              Дата начала: {dayjs(user.created_at).format('DD MMMM YYYY')}

              <br />
              Срок действия контракта: 12 месяцев
            </p>
          )}

          <h6 className={s.title}>Выгода</h6>

          <div className={s.ul}>
            <p className={s.li}>Рост продаж и никаких рисков;</p>

            <p className={s.li}>Бесплатная поддержка;</p>

            <p className={s.li}>Все заказы отгружаете самостоятельно и получаете компенсацию;</p>
          </div>

          <Button
            preset="secondary"
            className={s.btn}
            onClick={handleDownloadPdfClick}
            disabled={pdfDownloadProcessing}
          >
            подписать договор
          </Button>
        </div>

        <div className={s.item}>
          <div className={s.thanks}>
            <p className={s.text}>
              Спасибо, что присоединились к THE MONO! Ваша учетная запись проверена, и теперь вы
              можете начать продавать свои продукты на платформе
            </p>
          </div>

          <div className={s.financies}>
            <h5 className={s.title}>Информация для бухгалтерии</h5>

            <Input
              className={s.input}
              placeholder="Email"
              label="Электронная почта"
              value={emailForAccounting}
              error={errors.email_for_accounting}
              errorText
              onChange={setEmailForAccounting}
            />

            <p className={s.text}>
              Мы будем присылать копии счетов на этот адрес электронной почты
            </p>

            <DropZone
              label="Загрузите копию подписанного договора"
              maxFiles={1}
              uploadedFiles={uploadedFiles}
              onChange={(files) => {
                const contract = files[0];

                if (contract) {
                  if (!('id' in contract)) {
                    const formData = new FormData();

                    formData.append('contract', contract);

                    uploadContract(formData)
                      .unwrap()
                      .then((result) => {
                        if (result.file_id) {
                          setContractFileId(result.file_id);
                        }
                      })
                      .catch((e) => console.error(e));
                  }
                } else {
                  setContractFileId(null);
                }
              }}
            />

            <Button
              className={s.btn}
              preset="thirdly"
              onClick={handleStoreForm}
              disabled={formSavingProcessing}
            >
              ОБНОВИТЬ
            </Button>
          </div>
        </div>
      </div>
    </CommonBrandLayout>
  );
};
