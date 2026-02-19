import { FC } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Input } from '@/fsd/shared/ui/Input';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { ReturnBackButton } from '../components';

import { IUseFormProps, useForm } from '@/uix/forms';
import s from './BrandSettingsSecurity.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Компания', href: '/lk/brand/settings/company' },
  { name: 'Аккаунт', href: '/lk/brand/settings/account' },
  { name: 'Безопасность', isActive: true, href: '/lk/brand/settings/security' }
];

const formConfig: IUseFormProps = {
  defaultValues: {
    currentPassword: '',
    newPassword: '',
    newPassword2: '',
    sessions: []
  }
};

export const BrandSettingsSecurity: FC = () => {
  const { controllers } = useForm(formConfig);

  return (
    <CommonBrandLayout>
      <ReturnBackButton linkText="Настройки" heading="Настройки" href="/lk/brand/settings" />

      <BrandRow items={items} />

      <div className={s.columns}>
        <div className={s.column}>
          <div className={s.left}>
            <div className={s.leftItem}>
              <Title className={s.title} type="h5">
                Пароль
              </Title>

              <Text>
                Вы можете изменить свой пароль здесь. Пожалуйста, убедитесь, что вы повторно не
                используете какие-либо старые пароли или пароли, которые вы используете для других
                сервисов.
              </Text>
            </div>
          </div>

          <div className={s.right}>
            <Box className={s.boxItem}>
              <div className={s.inputLongWrapper}>
                <Input
                  label="Текущий пароль"
                  value={controllers.currentPassword.value as string}
                  onChange={(val) => controllers.currentPassword.onChange(val)}
                  className={s.inputLong}
                />
              </div>

              <div className={s.inputFlex}>
                <div className={s.inputMediumWrapper}>
                  <Input
                    label="Новый пароль"
                    value={controllers.newPassword.value as string}
                    onChange={(val) => controllers.newPassword.onChange(val)}
                    className={s.inputLong}
                  />
                </div>

                <div className={s.inputMediumWrapper}>
                  <Input
                    value={controllers.newPassword2.value as string}
                    onChange={(val) => controllers.newPassword2.onChange(val)}
                    label="Подтвердите новый пароль"
                    className={s.inputLong}
                  />
                </div>
              </div>

              <Button preset="thirdly">Обновить пароль</Button>
            </Box>
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <div className={s.leftItem}>
              <Title className={s.title} type="h5">
                Активные сеансы
              </Title>

              <Text>
                В этом обзоре показаны все последние пользовательские сеансы в вашей учетной записи.
                Вы можете принудительно выйти из любых удаленных сеансов. Если вы увидите какие-либо
                подозрительные логины, пожалуйста, немедленно смените свой пароль.
              </Text>
            </div>
          </div>

          <div className={s.right}>
            <Box heading="Сессии">
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Дата</th>

                    <th>Устройство</th>

                    <th>Расположение</th>

                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {Array(4)
                    .fill(null)
                    .map((_, idx) => (
                      <tr className={s.trDesktop} key={idx}>
                        <td>
                          <time>
                            <Text style="p4">15 авг 2023 в 11:24</Text>
                          </time>
                        </td>

                        <td>
                          <Text style="p4">Яндекс Браузер на Андроид 9</Text>
                        </td>

                        <td>
                          <Text style="p4">Санкт-Петербург, Россия</Text>
                        </td>

                        <td>
                          <Button preset="secondary">выход</Button>
                        </td>
                      </tr>
                    ))}

                  {Array(4)
                    .fill(null)
                    .map((_, idx) => (
                      <>
                        <tr className={s.trMobile} key={idx}>
                          <td>
                            <time>
                              <Text style="p4">15 авг 2023 в 11:24</Text>
                            </time>
                          </td>

                          <td>
                            <Button preset="secondary">выход</Button>
                          </td>

                          <td>
                            <Text style="p4">Яндекс Браузер на Андроид 9</Text>
                          </td>

                          <td>
                            <Text style="p4">Санкт-Петербург, Россия</Text>
                          </td>
                        </tr>
                      </>
                    ))}
                </tbody>
              </table>
            </Box>
          </div>
        </div>
      </div>
    </CommonBrandLayout>
  );
};
