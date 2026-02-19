import dayjs from 'dayjs';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { FC, useEffect, useState } from 'react';

import { useGetThreadQuery, useSendMessageMutation } from '@/fsd/entities/inbox/store/inbox.api';
import { Checkbox } from '@/fsd/shared/ui';
import { Input } from '@/fsd/shared/ui/Input';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { useForm } from '@/uix/forms';
import { getQueryStringParam } from '@/uix/utils/router';

import { ReturnBackButton } from '../components';

import s from './MessagesThread.module.scss';

const MessagesThread: FC = () => {
  const router = useRouter();
  const uid = getQueryStringParam(router.query, 'uid') ?? '0';
  const [messageValue, setMessageValue] = useState('');

  const { controllers } = useForm({
    defaultValues: {
      myMessageValue: '',
      file: ''
    }
  });

  const { data: currentThreadData, refetch: refetchThread } = useGetThreadQuery(uid);
  const [sendMessage] = useSendMessageMutation();

  const thread = currentThreadData?.data;

  useEffect(() => {
    const interval = setInterval(() => {
      refetchThread();
    }, 30000);

    return () => {
      clearInterval(interval);
    };
  }, [refetchThread]);

  return (
    <CommonBrandLayout>
      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand/inbox"
        linkText="Сообщения"
        heading="Поддержка"
      />

      <div className={s.flexWrap}>
        <div className={s.flexItem}>
          <div className={s.tableMessage}>
            <div className={s.inputMessageContent}>
              <textarea
                value={messageValue}
                onChange={(e) => setMessageValue(e.target.value)}
                placeholder="Напишите сообщение"
                className={s.textarea}
              />
            </div>

            <div className={s.inputWrapper}>
              <div className={s.inputContent}>
                <SimpleFileField
                  controller={controllers.file}
                  className={s.desk}
                  preset="default"
                />

                <SimpleFileField
                  controller={controllers.file}
                  className={s.mob}
                  preset="defaultImageMob"
                />
              </div>

              <Button
                disabled={!messageValue}
                preset="thirdly"
                onClick={() => {
                  const message = messageValue.trim();

                  if (message) {
                    setMessageValue('');

                    sendMessage({
                      message,
                      thread_id:
                        currentThreadData?.data.thread.id !== undefined
                          ? currentThreadData?.data.thread.id.toString()
                          : '0',
                      attachments: []
                    });
                  }
                }}
              >
                ОТПРАВИТЬ
              </Button>
            </div>

            <p className={s.description}>
              Максимум 6 МБ. Разрешенные форматы: .png, .jpg, .doc, .docx, .pdf, .rtf, .xls, .xlsx,
              .ppt, .pptx
            </p>
          </div>

          <div className={s.tableComments}>
            {thread?.thread?.messages !== null &&
              thread?.thread?.messages !== undefined &&
              thread?.thread?.messages
                .map((message) => (
                  <div className={s.item} key={thread.thread.id}>
                    <div className={s.itemContent}>
                      {thread.thread.collocutor_type === 'buyer' && (
                        <Image
                          src={
                            thread.collocutorShowcase?.logo_file?.path || '/assets/images/stub.png'
                          }
                          width={45}
                          height={45}
                          alt="avatar"
                        />
                      )}

                      {thread.thread.collocutor_type === 'brand' && (
                        <Image src="/assets/images/stub.png" width={45} height={45} alt="avatar" />
                      )}

                      <div>
                        <Title type="h5">{thread?.ownerBrandAccount?.company_title}</Title>

                        <time>{dayjs(thread?.thread.created_at).format('D MMMM')}</time>

                        <p> {message.message} </p>
                      </div>
                    </div>
                  </div>
                ))
                .reverse()}
          </div>
        </div>

        <div className={s.flexColumn}>
          <div className={s.tableShop}>
            <div className={s.header}>
              <Title type="h5">LE SECRET NATUREL</Title>

              <p>Аксессуары / Ювелирный магазин</p>

              <p>Москва</p>
            </div>

            <div className={s.descriptionItem}>
              <Title type="h6">Веб-сайт</Title>

              <p>https://www.lesecretnaturel.co ...</p>
            </div>

            <div className={s.descriptionItem}>
              <Title type="h6">VK</Title>

              <p>Не предоставляется</p>
            </div>

            <div className={s.descriptionItem}>
              <Title type="h6">Адрес</Title>

              <p>​Улица Богородский Вал, Преображенское район, Москва, 107076</p>
            </div>
          </div>

          <div className={s.discount}>
            <Title className={s.header} type="h5">
              Предоставьте скидку на LE SECRET NATUREL
            </Title>

            <Input
              classNameLabel={s.label}
              formFieldClassName={s.inputDiscountFormField}
              className={s.inputDiscount}
              label="Скидка*"
              placeholder="10"
              optionalText="%"
            />

            <Input
              classNameLabel={s.label}
              formFieldClassName={s.inputDiscountFormField}
              className={s.inputDiscount}
              label="Минимальная стоимость заказа"
              placeholder="0"
              optionalText="руб"
            />

            <Checkbox className={s.checkbox} label="Действует только при первом заказе" />

            <Button className="uix-x-button-thirdly special">СОХРАНИТЬ</Button>
          </div>
        </div>
      </div>
    </CommonBrandLayout>
  );
};

export default MessagesThread;
