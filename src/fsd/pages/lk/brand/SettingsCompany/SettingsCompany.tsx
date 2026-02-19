import { FC } from 'react';

import {
  SettingsCompanyCountryOptions,
  SettingsCompanyOptions
} from '@/fsd/__mocks__/SettingsCompanyOptions';
import { Checkbox, InputPhone, Select } from '@/fsd/shared/ui';
import { Box } from '@/fsd/shared/ui/Box';
import { DatePicker, DateValue } from '@/fsd/shared/ui/DatePicker';
import { Input } from '@/fsd/shared/ui/Input';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { IUseFormProps, useForm } from '@/uix/forms';

import { BrandRow, IBrandRowItem } from '../../components/BrandRow';
import { ReturnBackButton } from '../components';

import s from './SettingsCompany.module.scss';

const items: IBrandRowItem[] = [
  { name: 'Компания', isActive: true, href: '/lk/brand/settings/company' },
  { name: 'Аккаунт', href: '/lk/brand/settings/account' },
  { name: 'Безопасность', href: '/lk/brand/settings/security' }
];

const formConfig: IUseFormProps = {
  defaultValues: {
    phone_number: '',
    brand_name: '',
    email: '',
    email_buh: '',
    website: '',
    sendCopy: false,
    currency: '',
    email_support: '',
    name_of_company: '',
    inn: '',
    orgrn: '',
    accept_of_deal: '',
    nds_number: '',
    street: '',
    house_number: '',
    zipCode: '',
    city: '',
    country: '',
    vacation_start: '',
    vacation_end: ''
  }
};

export const SettingsCompany: FC = () => {
  const { controllers } = useForm(formConfig);

  return (
    <CommonBrandLayout>
      <ReturnBackButton linkText="Настройки" heading="Общие настройки" href="/lk/brand/settings" />

      <BrandRow items={items} />

      <div className={s.columns}>
        <div className={s.column}>
          <div className={s.left}>
            <Title type="h5">Информация об учетной записи</Title>

            <Text>Здесь вы можете указать основную информацию о своей учетной записи.</Text>
          </div>

          <div className={s.right}>
            <Box>
              <Input
                className={s.inp}
                value={controllers.brand_name.value as string}
                onChange={(val) => controllers.brand_name.onChange(val)}
                label="Название магазина*"
              />

              <Input
                className={s.inpMone}
                label="Адрес электронной почты*"
                value={controllers.email.value as string}
                onChange={(val) => controllers.email.onChange(val)}
              />

              <div className={s.phone}>
                <div className={s.subphone}>
                  <p>Номер телефона</p>

                  <InputPhone
                    value={controllers.phone_number.value as string}
                    onChange={(val) => controllers.phone_number.onChange(val)}
                  />
                </div>

                <Input
                  className={s.inpM}
                  value={controllers.website.value as string}
                  onChange={(val) => controllers.website.onChange(val)}
                  label="Веб-сайт*"
                />
              </div>

              <Select
                label="Валюта"
                placeholder="Выберите вариант"
                onChange={(val) => controllers.currency.onChange(val)}
                data={SettingsCompanyOptions}
                value={controllers.currency.value as string}
                withAsterisk
              />

              <div className={s.inpFlex}>
                <div className={s.inpWrapper}>
                  <Input
                    value={controllers.email_buh.value as string}
                    onChange={(val) => controllers.email_buh.onChange(val)}
                    className={s.inpM}
                    label="Адрес электронной почты бухгалтерии"
                  />

                  <div className={s.cf}>
                    <Checkbox
                      size="sm"
                      className={s.check}
                      checked={!!controllers.sendCopy.value}
                      onChange={(e) => {
                        controllers.sendCopy.onChange(e.target.value);
                      }}
                    />

                    <p>Оправить копию счетов на адрес электронной бухгалерии</p>
                  </div>
                </div>

                <div className={s.inpWrapper}>
                  <Input
                    value={controllers.email_support.value as string}
                    onChange={(val) => controllers.email_support.onChange(val)}
                    className={s.inpM}
                    label="Адрес электронной службы поддержки"
                  />

                  <Text style="p6" className={s.text}>
                    На этот адрес электронной почты вы будете получать сообщения в чате от розничных
                    продавцов
                  </Text>
                </div>
              </div>
            </Box>
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <Title type="h5">Сведения о компании</Title>

            <Text>
              Пожалуйста, следите за тем, чтобы информация о вашей компании была актуальной.
            </Text>
          </div>

          <div className={s.right}>
            <Box>
              <Input
                value={controllers.name_of_company.value as string}
                onChange={(val) => controllers.name_of_company.onChange(val)}
                label="Наименование организации*"
                className={s.inpM}
              />

              <div className={s.inpFlex}>
                <Input
                  value={controllers.inn.value as string}
                  onChange={(val) => controllers.inn.onChange(val)}
                  className={s.inpM}
                  label="ИНН*"
                />

                <Input
                  value={controllers.orgrn.value as string}
                  onChange={(val) => controllers.orgrn.onChange(val)}
                  className={s.inpM}
                  label="ОГРН*"
                />
              </div>

              <div className={s.inpFlexTwo}>
                <Input
                  value={controllers.accept_of_deal.value as string}
                  onChange={(val) => controllers.accept_of_deal.onChange(val)}
                  className={s.inpFlex}
                  label="Подтверждение договора с системным оператором*"
                />

                <Button className="uix-x-button-secondary">добавить</Button>
              </div>

              <p className={s.text}>
                Этот документ является обязательным, если у вас есть требования к системному
                оператору
              </p>

              <Input
                value={controllers.nds_number.value as string}
                onChange={(val) => controllers.nds_number.onChange(val)}
                label="Номер плательщика НДС*"
                className={s.inpMone}
              />

              <Text className={s.messageText} style="p6">
                Обратите внимание, что изменение вашего адреса не повлияет на этикетки отправленного
                заказа / упаковочные листы.
              </Text>

              <div className={s.inpFlex}>
                <Input
                  value={controllers.street.value as string}
                  onChange={(val) => controllers.street.onChange(val)}
                  label="Улица*"
                  className={s.inpM}
                />

                <Input
                  value={controllers.house_number.value as string}
                  onChange={(val) => controllers.house_number.onChange(val)}
                  label="Номер дома*"
                  className={s.inpM}
                />
              </div>

              <div className={s.inpFlex}>
                <Input
                  value={controllers.zipCode.value as string}
                  onChange={(val) => controllers.zipCode.onChange(val)}
                  label="Почтовый индекс*"
                  className={s.inpM}
                />

                <Input
                  value={controllers.city.value as string}
                  onChange={(val) => controllers.city.onChange(val)}
                  label="Город*"
                  className={s.inpM}
                />
              </div>

              <Select
                className={s.select}
                label="Страна"
                placeholder="Выберите вариант"
                onChange={(val) => controllers.country.onChange(val)}
                data={SettingsCompanyCountryOptions}
                value={controllers.country.value as string}
                withAsterisk
              />
            </Box>
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <Title type="h5">Банковские счета</Title>

            <Text>Выберите, на какой банковский счет вы хотели бы перевести свои выплаты.</Text>
          </div>

          <div className={s.right}>
            <Box>
              <div className={s.boxHeading}>
                <Title type="h6">Банковские счета</Title>

                <Button className="uix-x-button-secondary">добавить банковский счет</Button>
              </div>

              <div className={s.boxContent}>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>Банковский счет</th>

                      <th>Владелец счета</th>

                      <th></th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr className={s.underlineDesktop}>
                      <td className={s.underline}>Посмотреть детали платежа</td>

                      <td></td>

                      <td className={s.special}>Проверяется</td>
                    </tr>

                    <tr className={s.underlineMobile}>
                      <td className={s.underline}>Посмотреть детали платежа</td>

                      <td className={s.special}>Проверяется</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Box>
          </div>
        </div>

        <div className={s.column}>
          <div className={s.left}>
            <Title type="h5">Режим отпуска</Title>

            <Text>
              При включенном режиме отпуска посетители вашего магазина будут проинформированы о том,
              что в данный момент вы закрыты и что заказы будут обработаны позже. Витрина вашего
              магазина также не будет подсвечиваться во время вашего отпуска.
            </Text>
          </div>

          <div className={s.right}>
            <Box>
              <div id={s.date} className={s.inpFlex}>
                <DatePicker
                  className={s.inpMone}
                  label="Дата начала"
                  placeholder="дд.мм.гггг"
                  value={controllers.vacation_start.value as DateValue}
                  onChange={(val) => controllers.vacation_start.onChange(val)}
                  withAsterisk
                />

                <DatePicker
                  className={s.inpMone}
                  label="Дата окончания"
                  placeholder="дд.мм.гггг"
                  value={controllers.vacation_end.value as DateValue}
                  onChange={(val) => controllers.vacation_end.onChange(val)}
                  withAsterisk
                />
              </div>
            </Box>
          </div>
        </div>

        <div className={s.btns}>
          <Button className="uix-x-button-secondary">Перезагрузить</Button>

          <Button className="uix-x-button-thirdly">Обновить</Button>
        </div>
      </div>
    </CommonBrandLayout>
  );
};
