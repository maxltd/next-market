import { FC } from 'react';
import PhoneInput from 'react-phone-input-2';

import 'react-phone-input-2/lib/style.css';

import { Box } from '@/fsd/shared/ui/Box';
import { Input } from '@/fsd/shared/ui/Input';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { ReturnBackButton } from '../components';

import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import s from './SettingsAccount.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Компания', href: '/lk/brand/settings/company' },
  { name: 'Aккаунт', isActive: true, href: '/lk/brand/settings/account' },
  { name: 'Безопасность', href: '/lk/brand/settings/security' }
];

export const SettingsAccount: FC = () => (
  <CommonBrandLayout>
    <ReturnBackButton linkText="Настройки" heading="Счет" href="/lk/brand/settings" />

    <BrandRow items={items} />

    <div className={s.columns}>
      <div className={s.column}>
        <div className={s.left}>
          <div className={s.leftContent}>
            <Title type="h5">Информация об аккаунте</Title>

            <Text>Пожалуйста, заполните свои основные данные и выберите фотографию профиля.</Text>
          </div>
        </div>

        <div className={s.right}>
          <Box>
            <div className={s.boxContent}>
              <div className={s.boxHeading}>
                <div className={s.avatar} />

                <SimpleFileField preset="defaultImageMob" className={s.mob} />

                <SimpleFileField preset="defaultImage" className={s.desk} />

                {/* <div className={s.inputWrapper}>
                  <Input className={s.in} placeholder="Файл не выбран" />
                </div>

                <Button preset="secondary">Добавить</Button> */}
              </div>

              <div className={s.boxContent}>
                <div className={s.inputMWrapper}>
                  <Input label="Имя*" />

                  <Input label="Фамилия*" />
                </div>

                <div className={s.inputLWrapper}>
                  <Input label="Адрес электронной почты*" />

                  <div className={s.ss}>
                    <PhoneInput
                      country="ru"
                      buttonStyle={{
                        height: '46px',
                        background: 'white',
                        width: 68
                      }}
                      inputStyle={{
                        height: 46,
                        color: '#9CA3AF',
                        marginLeft: 30,
                        display: 'block',
                        width: 'calc(100% - 30px)',
                        borderRadius: '0px'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Box>
        </div>
      </div>
    </div>

    <div className={s.btns}>
      <Button className="uix-x-button-secondary">Перезагрузить</Button>

      <Button className="uix-x-button-thirdly">Обновить</Button>
    </div>
  </CommonBrandLayout>
);
