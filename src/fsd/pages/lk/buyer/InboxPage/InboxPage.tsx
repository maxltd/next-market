import dayjs from 'dayjs';
import Image from 'next/image';
import { FC, useEffect, useState } from 'react';

import {
  useGetThreadQuery,
  useGetThreadWithShowcaseMutation,
  useGetThreadsQuery,
  useSendMessageMutation
} from '@/fsd/entities/inbox/store/inbox.api';
import { BrandSearchThreadsSection } from '@/fsd/entities/inbox/ui/BrandSearchThreadsSection';
import { SearchShowcaseModal } from '@/fsd/entities/inbox/ui/SearchShowcaseModal';
import { AddFile } from '@/fsd/shared/assets/icons/AddFile';
import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { SentIcon } from '@/fsd/shared/assets/icons/SentIcon';
import { CommonBuyerLayout } from '@/fsd/widgets/layouts/CommonBuyerLayout';
import { Button } from '@/uix/components/buttons';

import s from './InboxPage.module.scss';

export const InboxPage: FC = () => {
  const { data: threadsData, refetch: refetchThreads } = useGetThreadsQuery();
  const [getThreadWithShowcase] = useGetThreadWithShowcaseMutation();
  const [sendMessage] = useSendMessageMutation();

  const [currentThreadId, setCurrentThreadId] = useState<string | null>(null);

  const { data: currentThreadData, refetch: refetchThread } = useGetThreadQuery(
    currentThreadId || '',
    {
      skip: !currentThreadId
    }
  );

  const [sendingMessageValue, setSendingMessageValue] = useState<string>('');
  const [modalMessageOpened, setModalMessageOpened] = useState(false);

  const threads = threadsData ? threadsData.data : [];
  const currentThread = currentThreadData ? currentThreadData.data : null;

  useEffect(() => {
    const interval = setInterval(() => {
      refetchThreads();
      refetchThread();
    }, 30000);

    return () => {
      clearInterval(interval);
    };
  }, [refetchThreads, refetchThread]);

  return (
    <CommonBuyerLayout>
      <h3 className={s.header}>Входящие</h3>

      <section className={s.section}>
        <div className={s.dmwrapper}>
          <BrandSearchThreadsSection onStartNewThreadClick={() => setModalMessageOpened(true)} />

          <div className={s.dmchats}>
            {threads.map(({ thread, collocutorShowcase, collocutorBrandAccount }) => (
              <div
                className={thread.id === currentThreadId ? s.dmchatActive : s.dmchat}
                key={thread.id}
                onClick={() => setCurrentThreadId(thread.id)}
              >
                <Image
                  className={s.dmbrandImage}
                  src={collocutorShowcase?.logo_file?.path || '/assets/images/stub.png'}
                  width={40}
                  height={40}
                  alt=""
                />

                <div className={s.dmbox}>
                  <div className={s.dmrow}>
                    <h3 className={s.dmbranTitle}>{collocutorBrandAccount?.company_title}</h3>

                    {!!thread.last_message_at && (
                      <p className={s.dmdate}>
                        {dayjs(thread.created_at).locale('ru').format('D MMMM')}
                      </p>
                    )}
                  </div>

                  {!!thread.last_message && <p className={s.dmmessage}>{thread.last_message}</p>}
                </div>
              </div>
            ))}

            <SearchShowcaseModal
              opened={modalMessageOpened}
              onClose={() => setModalMessageOpened(false)}
              onSuccess={(showcaseId) => {
                if (showcaseId) {
                  getThreadWithShowcase(showcaseId)
                    .unwrap()
                    .then((res) => {
                      setModalMessageOpened(false);
                      setCurrentThreadId(res.data.id);
                    })
                    .catch((e) => console.error(e));
                }
              }}
            />
          </div>
        </div>

        {currentThreadId === null ? (
          <div className={s.dmwrapperMobile}>
            <BrandSearchThreadsSection onStartNewThreadClick={() => setModalMessageOpened(true)} />

            <div className={s.dmchats}>
              {threads.map(({ thread, collocutorShowcase, collocutorBrandAccount }) => (
                <div
                  className={thread.id === currentThreadId ? s.dmchatActive : s.dmchat}
                  key={thread.id}
                  onClick={() => setCurrentThreadId(thread.id)}
                >
                  <Image
                    className={s.dmbrandImage}
                    src={collocutorShowcase?.logo_file?.path || '/assets/images/stub.png'}
                    width={40}
                    height={40}
                    alt="brand image"
                  />

                  <div className={s.dmbox}>
                    <div className={s.dmrow}>
                      <h3 className={s.dmbranTitle}>{collocutorBrandAccount?.company_title}</h3>

                      {!!thread.last_message_at && (
                        <p className={s.dmdate}>
                          {dayjs(thread.created_at).locale('ru').format('D MMMM')}
                        </p>
                      )}
                    </div>

                    {!!thread.last_message && <p className={s.dmmessage}>{thread.last_message}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div key={currentThread?.thread.id} className={s.chatwrapperMobile}>
            <div className={s.back} onClick={() => setCurrentThreadId(null)}>
              <ChevronLeftIcon />

              <h3>Входящие</h3>
            </div>

            <div>
              <div className={s.chatheading}>
                <Image
                  className={s.chatbrandImage}
                  src={
                    currentThread?.collocutorShowcase?.logo_file?.path || '/assets/images/stub.png'
                  }
                  width={40}
                  height={40}
                  alt="brand image"
                />

                <h3>{currentThread?.collocutorBrandAccount?.company_title}</h3>

                {!!currentThread?.collocutorShowcase && (
                  <Button
                    preset="primarySolid"
                    element="a"
                    target="_blank"
                    href={`/brands/${currentThread?.collocutorShowcase.id}`}
                  >
                    вирина бренда
                  </Button>
                )}
              </div>

              <div className={s.chatchat}>
                {currentThread?.thread.messages?.map((message) =>
                  currentThread?.thread.collocutor_id === message.user_id ? (
                    <div key={message.id}>
                      <div className={s.chatbrandMessage}>
                        <Image
                          className={s.chatbrandImage}
                          src={
                            currentThread?.collocutorShowcase?.logo_file?.path ||
                            '/assets/images/stub.png'
                          }
                          width={40}
                          height={40}
                          alt="brand image"
                        />

                        <p className={s.chatmessage}>{message.message}</p>
                      </div>

                      <p className={s.chatdate}>
                        {dayjs(message.created_at).locale('ru').format('D MMMM')}
                      </p>
                    </div>
                  ) : (
                    <div key={message.id}>
                      <div className={s.chatuserMessage}>
                        <p className={s.chatmessage}>{message.message}</p>
                      </div>

                      <p className={s.chatuserDate}>
                        {dayjs(message.created_at).locale('ru').format('D MMMM')}
                      </p>
                    </div>
                  )
                )}
              </div>

              <div className={s.chatfooter}>
                {!!currentThread && (
                  <>
                    <AddFile /* onClick={onAddFileClick} */ />

                    <div className={s.chatinputWrapper}>
                      <input
                        type="text"
                        placeholder="Введите сообщение"
                        value={sendingMessageValue}
                        onChange={(e) => setSendingMessageValue(e.target.value)}
                        onKeyUp={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();

                            const message = sendingMessageValue.trim();

                            if (message && currentThread) {
                              sendMessage({
                                message,
                                thread_id: currentThread.thread.id,
                                attachments: []
                              });
                            }

                            setSendingMessageValue('');
                          }
                        }}
                      />
                    </div>

                    <Button
                      preset="thirdly"
                      disabled={!sendingMessageValue.trim()}
                      onClick={() => {
                        const message = sendingMessageValue.trim();

                        if (message) {
                          sendMessage({
                            message,
                            thread_id: currentThread.thread.id,
                            attachments: []
                          });
                        }

                        setSendingMessageValue('');
                      }}
                    >
                      <SentIcon className={s.sentIcon} />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        <div className={s.chatwrapper}>
          <div>
            <div className={s.chatheading}>
              {!!currentThread && (
                <>
                  <Image
                    className={s.chatbrandImage}
                    src={
                      currentThread.collocutorShowcase?.logo_file?.path || '/assets/images/stub.png'
                    }
                    width={40}
                    height={40}
                    alt="brand image"
                  />

                  <h3>{currentThread.collocutorBrandAccount?.company_title}</h3>

                  {!!currentThread.collocutorShowcase && (
                    <Button
                      preset="primarySolid"
                      element="a"
                      target="_blank"
                      href={`/brands/${currentThread.collocutorShowcase.id}`}
                    >
                      вирина бренда
                    </Button>
                  )}
                </>
              )}
            </div>

            <div className={s.chatchat}>
              {currentThread?.thread.messages?.map((message) => {
                if (message.user_id === currentThread.thread.collocutor_id) {
                  return (
                    <div key={message.id}>
                      <div className={s.chatbrandMessage}>
                        <Image
                          className={s.chatbrandImage}
                          src={
                            currentThread.collocutorShowcase?.logo_file?.path ||
                            '/assets/images/stub.png'
                          }
                          width={40}
                          height={40}
                          alt="brand image"
                        />

                        <p className={s.chatmessage}>{message.message}</p>
                      </div>

                      <p className={s.chatdate}>
                        {dayjs(message.created_at).locale('ru').format('D MMMM')}
                      </p>
                    </div>
                  );
                }

                return (
                  <div key={message.id}>
                    <div className={s.chatuserMessage}>
                      <p className={s.chatmessage}>{message.message}</p>
                    </div>

                    <p className={s.chatuserDate}>
                      {dayjs(message.created_at).locale('ru').format('D MMMM')}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className={s.chatfooter}>
              {!!currentThread && (
                <>
                  <AddFile /* onClick={onAddFileClick} */ />

                  <div className={s.chatinputWrapper}>
                    <input
                      type="text"
                      placeholder="Введите сообщение"
                      value={sendingMessageValue}
                      onChange={(e) => setSendingMessageValue(e.target.value)}
                      onKeyUp={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();

                          const message = sendingMessageValue.trim();

                          if (message && currentThread) {
                            sendMessage({
                              message,
                              thread_id: currentThread.thread.id,
                              attachments: []
                            });
                          }

                          setSendingMessageValue('');
                        }
                      }}
                    />
                  </div>

                  <Button
                    preset="thirdly"
                    disabled={!sendingMessageValue.trim()}
                    onClick={() => {
                      const message = sendingMessageValue.trim();

                      if (message && currentThread) {
                        sendMessage({
                          message,
                          thread_id: currentThread.thread.id,
                          attachments: []
                        });
                      }

                      setSendingMessageValue('');
                    }}
                  >
                    отправить
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </CommonBuyerLayout>
  );
};
