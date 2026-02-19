import Link from 'next/link';
import { FC, useState } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { CheckMessageModal } from '@/fsd/shared/ui/Modal/CheckMessagesModal';
import { Textarea } from '@/fsd/shared/ui/Textarea';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { Steps } from '../InviteRetailers/components';
import { CompleteSteps, ReturnBackButton } from '../components';

import s from './AdvertisingMessages.module.scss';

const items: IBrandRowItem[] = [
  {
    name: 'Создать кампанию',
    isActive: true,
    href: '/lk/brand/advertising/advertising-select-recipients'
  },
  { name: 'Прошлые кампании', href: '/lk/brand/advertising' }
];

export const AdvertisingMessages: FC = () => {
  const [isCheckMessageModalVisible, setIsCheckMessageModalVisible] = useState(false);

  const handleCheckMessageModalVisible = () => {
    setIsCheckMessageModalVisible((isCheckMessageModalVisible) => !isCheckMessageModalVisible);
  };
  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand"
        linkText="Панель приборов"
        heading="Рекламные кампании"
      />

      <BrandRow items={items} />

      <div className={s.columns}>
        <div className={s.column}>
          <div className={s.left}>
            <Title type="h5">Кампании</Title>

            <Text>
              Теперь вы можете отправлять электронные письма существующим и потенциальным клиентам
              через <br />
              THE MONO. Сообщайте своим существующим клиентам, когда проводится рекламная акция,
              когда вы выпускаете новую коллекцию или другие актуальные обновления о вашем бренде.
              Свяжитесь с потенциальными клиентами и развейте любые их сомнения или вопросы. Вы
              также можете предложить им специальную скидку, чтобы поощрить за выбор вашего бренда.
            </Text>

            <Text className={s.underline}>
              Прочитайте статью нашего справочного центра для получения дополнительной информации
            </Text>
          </div>

          <div className={s.right}>
            <Steps
              step={2}
              textOne="Выбирайте получателей"
              textTwo="Личное сообщение"
              textThree="Успех"
            />

            <Box className={s.box}>
              <Title type="h5">Сообщение, которое получат покупатели</Title>

              <Textarea className={s.textarea} label="Добавьте личное сообщение:" />

              <Text className={s.textMessage} onClick={handleCheckMessageModalVisible}>
                Предварительный просмотр электронной почты
              </Text>

              <div className={s.btns}>
                <Button
                  preset="secondary"
                  element={Link}
                  href="/lk/brand/advertising/advertising-messages"
                >
                  НАЗАД
                </Button>

                <Button
                  preset="thirdly"
                  element={Link}
                  href="/lk/brand/advertising/advertising-success"
                >
                  СЛЕДУЮЩИЙ
                </Button>
              </div>
            </Box>
          </div>
        </div>
      </div>

      <CheckMessageModal
        opened={isCheckMessageModalVisible}
        onClose={handleCheckMessageModalVisible}
      />
    </CommonBrandLayout>
  );
};
