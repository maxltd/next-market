import { FC } from 'react';

import { CircleArrowRightIcon } from '@/fsd/shared/assets/icons/CircleArrowRightIcon';
import { SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import { ReturnBackButton } from '../components';

import s from './OrdersCustomerForm.module.scss';

export const OrdersCustomerForm: FC = () => {
  return (
    <CommonBrandLayout>
      <ReturnBackButton linkText="Заказ №ORC234414" heading="Связаться с Бродвеем" />

      <div className={s.columns}>
        <div className={s.left}>
          <SmartTextField
            type="textarea"
            preset="textarea"
            label="Текст сообщения:
"
          />

          <div className={s.filerow}>
            <SimpleFileField
              preset="defaultImage"
              placeholder="Добавьте файл"
              helpText="Максимум 6MБ. Допустимые форматы: png, jpg, doc, docx, pdf, rft, xls., ppt, pptx"
            />

            <Button className="uix-x-button-thirdly">Отправить</Button>
          </div>
        </div>

        <div className={s.right}>
          <div className={s.rightItem}>
            <div className={`${s.subitem} ${s.primary}`}>
              <Title type="h6" className={s.rightHeading}>
                Broadway, г.Омск
              </Title>

              <Text>Магазин одежды/обуви</Text>

              <Text style="p6" className={s.textUpper}>
                г.Омск, Российская Федерация
              </Text>

              <Text style="p6" className={s.textUpper}>
                2 физических магазина | 3-5 интернет-магазинов
              </Text>
            </div>

            <div className={s.subitem}>
              <Text style="p6" className={s.textUpper}>
                Веб-сайт
              </Text>

              <Title type="h6" className={s.titleUpper}>
                https://brushnikabrand.com/
              </Title>
            </div>

            <div className={s.subitem}>
              <Text style="p6" className={s.textUpper}>
                Инстаграм
              </Text>

              <Title type="h6" className={s.titleUpper}>
                Не предоставлен
              </Title>
            </div>

            <div className={s.subitem}>
              <Text style="p6" className={s.textUpper}>
                Адрес
              </Text>

              <Title type="h6" className={s.titleUpper}>
                Бродвей
              </Title>

              <Title type="h6" className={s.titleUpper}>
                ул.Ленина д.5, пом. подвальное 1
              </Title>

              <Title type="h6" className={s.titleUpper}>
                644099, Омск, Российская Федерация
              </Title>
            </div>

            <div className={`${s.subitem} ${s.primary}`}>
              <Text style="p6" className={s.textUpper}>
                Ценность заказа
              </Text>

              <Title type="h6" className={s.titleUpper}>
                10 000 руб
              </Title>
            </div>

            <Button className="uix-x-button-secondary uix-x-button-margin-top-small primary">
              ПОСМОТРЕТЬ ИНФОРМАЦИЮ
            </Button>

            <Button className="uix-x-button-secondary uix-x-button-margin-top-small primary">
              СОЗДАТЬ ЗАКАЗ
            </Button>
          </div>

          <div className={s.rightItem}>
            <Title type="h6" className={`${s.rightHeading} ${s.primary}`}>
              Дайте скидку на Бродвей
            </Title>

            <div className={s.inputWrapper}>
              <SmartTextField
                label="Скидка, %"
                placeholder="0"
                preset="input"
                suffix="%"
                type="text"
              />
            </div>

            <div className={s.inputWrapper}>
              <SmartTextField
                label="Минимальная стоимость заказа"
                placeholder="1000"
                preset="input"
                suffix="руб"
                type="text"
              />
            </div>

            <Button className="uix-x-button-secondary uix-x-button-margin-top-small primary">
              СОХРАНИТЬ
            </Button>
          </div>

          <div className={s.rightItem}>
            <Title type="h6" className={s.rightHeading}>
              Примечание для клиентов
            </Title>

            <SmartTextField
              placeholder="Эта заметка видна только вам"
              preset="textarea"
              type="textarea"
            />

            <Button className="uix-x-button-secondary uix-x-button-margin-top-small primary">
              Сохранить
            </Button>
          </div>

          <div className={s.rightItem}>
            <Title type="h6" className={s.rightHeading}>
              Группы клиентов
            </Title>

            <div className={s.options}>
              <div className={s.selectWrapper}>
                <SelectUI classNameControl={s.select} options={[]} placeholder="Выберете группу" />
              </div>

              <Button className="uix-x-button-secondary">добавить</Button>
            </div>
          </div>

          <div className={s.lastItem}>
            <div className={s.row}>
              <CircleArrowRightIcon className={s.svg} />

              <div>
                <Text style="p4">Заказ получен</Text>

                <Text className={s.order} style="p6">
                  ООО «ЯР.МАРКА» уведомлено о данном заказе
                </Text>
              </div>
            </div>

            <div className={s.row}>
              <div className={s.svgWrapper}>
                <CircleArrowRightIcon className={s.svg} />
              </div>

              <div>
                <Text style="p4">Заказ создан</Text>

                <Text className={s.order} style="p6">
                  заказ создан ООО «ЯР.МАРКА»
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CommonBrandLayout>
  );
};
