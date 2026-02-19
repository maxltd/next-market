import { FC } from 'react';

import { AlertCircleIcon } from '@/fsd/shared/assets/icons/AlertCircleIcon';
import { Box } from '@/fsd/shared/ui/Box';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Input } from '@/fsd/shared/ui/Input';
import { Textarea } from '@/fsd/shared/ui/Textarea';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../components';

import { CheckboxRadioNew } from '@/fsd/shared/ui/CheckboxRadioNew';
import s from './OrdersCustomerCRMCard.module.scss';

export const OrdersCustomerCRMCard: FC = () => (
  <CommonBrandLayout>
    <ReturnBackButton
      className={s.returnBackButton}
      linkText="Заказ №ORC234414"
      heading="Связаться с Бродвеем"
    />

    <div className={s.flex}>
      <div className={s.left}>
        <Box classNameBoxContent={s.boxContent} className={s.box}>
          <div className={s.leftFlex}>
            <Title type="h6">Broadway, г.Омск</Title>

            <Text className={s.status} style="p7">
              10%
            </Text>

            <Text className={s.status} style="p7">
              Требуется проверка
            </Text>
          </div>

          <Text className={s.leftText}>Магазин одежды/обуви</Text>

          <Text className={s.leftText} style="p6">
            г.Омск, Российская Федерация
          </Text>

          <Text className={`${s.leftText} ${s.last}`} style="p6">
            2 физических магазина | 3-5 интернет-магазинов
          </Text>

          <Text style="p6">Веб-сайт</Text>

          <Title className={s.leftText} type="h6">
            https://brushnikabrand.com/
          </Title>

          <Text className={`${s.leftText} ${s.color}`} style="p6">
            Инстаграм
          </Text>

          <Title className={`${s.leftText} ${s.color}`} type="h6">
            Не предоставлен
          </Title>

          <Text style="p6">Адрес</Text>

          <Title className={s.leftText} type="h6">
            Бродвей
          </Title>

          <Title className={s.leftText} type="h6">
            ул.Ленина д.5, пом. подвальное 1
          </Title>

          <Title className={s.leftText} type="h6">
            644099, Омск, Российская Федерация
          </Title>

          <Text style="p6">Ценность заказа</Text>

          <Title className={`${s.leftText} ${s.last}`} type="h6">
            10 000 руб
          </Title>

          <Button className="uix-x-button-secondary uix-x-button-margin-top-small special">
            Общаться с клиентом
          </Button>

          <Button className="uix-x-button-secondary uix-x-button-margin-top-small special">
            СОЗДАТЬ ЗАКАЗ
          </Button>
        </Box>

        <Box heading="Дайте скидку на Бродвей" className={s.box}>
          <Input className={s.input} label="Скидка, %" optionalText="%" placeholder="10" />

          <Input
            className={s.input}
            label="Минимальная стоимость заказа"
            optionalText="руб"
            placeholder="1000"
          />

          <Button
            className={`uix-x-button-thirdly uix-x-button-margin-top-small special ${s.btnSave}`}
          >
            СОХРАНИТЬ
          </Button>
        </Box>

        <Box heading="Примечание для клиентов" className={s.box}>
          <Textarea placeholder="Эта заметка видна только вам" className={s.textarea} />

          <Button className="uix-x-button-thirdly  uix-x-button-size-m">СОХРАНИТЬ</Button>
        </Box>

        <Box heading="Группы клиентов" className={s.box}>
          <div className={s.boxFlex}>
            <SelectUI
              classNameControl={s.select}
              classNameOption={s.option}
              classNameMenu={s.menu}
              classNameisSelectedOption={s.isSelectedOption}
              options={[]}
              placeholder="Выберите группу"
            />

            <Button className="uix-x-button-secondary">ДОБАВИТЬ</Button>
          </div>
        </Box>
      </div>

      <div className={s.right}>
        <Box classNameBoxContent={s.boxContent} className={s.item}>
          <div className={`${s.elements} ${s.one}`}>
            <div>
              <Title type="h6">Общая стоимость заказа</Title>

              <Text style="p5">10 000 руб</Text>
            </div>

            <div className={s.special}>
              <Title type="h6">Стоимость корзины</Title>

              <div className={s.alert}>
                <Text className={s.hiddenText}>
                  Показатель суммы товаров, которые покупатель добавил в корзину
                </Text>

                <AlertCircleIcon />
              </div>

              <Text style="p5">10 000 руб</Text>
            </div>

            <div>
              <Title type="h6">Посещение магазина</Title>

              <Text style="p5">
                10 <span className={s.span}>(последние 90 дней)</span>
              </Text>
            </div>
          </div>
        </Box>

        <Box
          classNameHeading={s.boxHeading}
          classNameBoxContent={s.boxContent}
          className={s.item}
          heading="Заказы"
        >
          <div className={`${s.elements} ${s.two}`}>
            <Text>ORC234414</Text>

            <Text>10 000 руб</Text>

            <Text className={s.status}>Подтвердить</Text>

            <Text className={s.span}>10-07-2023 в 13:41</Text>

            <Button className="uix-x-button-secondary uix-x-button-size-m">ПОСМОТРЕТЬ ЗАКАЗ</Button>
          </div>

          <div className={s.ordersCardMobile}>
            <div className={s.row}>
              <Text>ORC234414</Text>

              <Text className={s.status}>Подтвердить</Text>
            </div>

            <div className={s.row}>
              <Text>10 000 руб</Text>

              <Text className={s.span}>10-07-2023 в 13:41</Text>
            </div>

            <Button className="uix-x-button-secondary uix-x-button-size-m">ПОСМОТРЕТЬ ЗАКАЗ</Button>
          </div>
        </Box>

        <div className={s.chart}>
          <div className={s.headerChart}>
            <CheckboxRadioNew className={s.checkboxRadio} />

            <Title type="h6">График</Title>
          </div>

          <div className={s.flexTwo}>
            <CheckboxRadioNew className={s.checkboxRadio} />

            <Text style="p6">Доступ запрошен Данилом Олленом</Text>

            <Text style="p6" className={s.span}>
              10-07-2023 в 13:41
            </Text>
          </div>
        </div>
      </div>
    </div>
  </CommonBrandLayout>
);
