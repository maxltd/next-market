import { FC } from 'react';

import { CalendarFiledIcon } from '@/fsd/shared/assets/icons/CalendarFiledIcon';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Checkbox } from '@/fsd/shared/ui';
import { Input } from '@/fsd/shared/ui/Input';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { ReturnBackButton } from '../components';

import s from './WholesalePricesDiscountsEdit.module.scss';

export const WholesalePricesDiscountsEdit: FC = () => (
  <CommonBrandLayout>
    <div className={s.header}>
      <ReturnBackButton
        linkText="Оптовые цены и скидки"
        heading="Установить оптовую цену или скидку"
        href="/lk/brand/wholesale-prices-discounts"
      />

      <div className={s.infoMessage}>
        <span />

        <div className={s.content__info}>
          <p>
            Необходимо ввести имя в поле. <br /> Поле процентов является обязательным.
          </p>

          <CloseIcon />
        </div>
      </div>
    </div>

    <div className={s.showcase_basics__section}>
      <div>
        <Title className={s.section__header} type="h5">
          Настройки
        </Title>

        <p className={s.text}>
          Выберите название и сумму скидки, которую получат розничные продавцы.
        </p>
      </div>

      <div className={s.setting_row}>
        <div className={s.setting_row__content}>
          <Input className={s.input_setting} label="Название*" />

          <Input
            formFieldClassName={s.input_discount__wrapper}
            className={s.input_discount}
            classNameOptionalValue={s.inputOptionalValue}
            label="Скидка*"
            optionalText="%"
          />

          <div className={s.period_section}>
            <Checkbox className={s.checkbox__label} label="Всегда активен" />

            <Checkbox
              className={s.checkbox__label}
              label="Действует в течение ограниченного периода"
            />

            <div className={s.description}>
              <p>Вы можете выбрать дату начала, дату окончания или и то, и другое.</p>

              <p className={s.dot}>
                Если установлены обе даты, эта скидка будет действовать между указанными датами.
              </p>

              <p className={s.dot}>
                Если установлена только конечная дата, эта скидка всегда будет действовать до
                указанной даты.
              </p>

              <p className={s.dot}>
                Если установлена только начальная дата, эта скидка всегда будет действовать с
                указанной даты.
              </p>

              <p>Вы всегда можете изменить эти даты позже.</p>
            </div>

            <div className={s.input__wrapper}>
              <div>
                <Input
                  formFieldClassName={s.input_data__form}
                  className={s.input_data}
                  label="Начинается в*"
                  placeholder="дд.мм.гггг"
                />

                <CalendarFiledIcon />

                <p>Часовой пояс: Европа /Амстердам (GMT +02:00)</p>
              </div>

              <div>
                <Input
                  formFieldClassName={s.input_data__form}
                  className={s.input_data}
                  label="Действительно до*"
                  placeholder="дд.мм.гггг"
                />

                <CalendarFiledIcon />

                <p>Часовой пояс: Европа /Амстердам (GMT +02:00)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className={s.section}>
      <div>
        <Title className={s.section__header} type="h5">
          Оптовую цена или скидка
        </Title>

        <p className={s.text}>Вы хотите установить скидку или оптовую цену</p>
      </div>

      <div className={s.priceOrDiscount_row}>
        <Title type="h5">Применить скидку как</Title>

        <Checkbox className={s.checkbox__label} label="Скидка на товары" />

        <Checkbox className={s.checkbox__label} label="Оптовое ценообразование" />

        <p className={s.note}>
          <span>ПРИМЕЧАНИЕ:</span> Розничному продавцу необходимо приобрести как минимум такое
          количество товаров, чтобы получить скидку на этот товар.
        </p>

        <Input className={s.input_discount} />
      </div>
    </div>

    <div className={s.section}>
      <div>
        <Title className={s.section__header} type="h5">
          Продукты
        </Title>

        <p className={s.text}>
          Вы можете указать, на какой продукт или группы продуктов должна предоставляться эта
          скидка.
        </p>
      </div>

      <div className={s.products_row}>
        <Checkbox className={s.checkbox__label} label="Все товары" />

        <Checkbox className={s.checkbox__label} label="Только выбранные товары" />
      </div>
    </div>

    <div className={s.section}>
      <div>
        <Title className={s.section__header} type="h5">
          Группы клиентов
        </Title>

        <p className={s.text}>
          Выберите группы клиентов, которые получат скидку. Если скидка составляет 5% или выше, мы
          автоматически отправим сообщение продавцу.
        </p>
      </div>

      <div className={s.clientGroups_row}>
        <Title type="h5">Кто получит эту скидку?</Title>

        <Checkbox className={s.checkbox__label} label="Все розничные продавцы" />

        <Checkbox className={s.checkbox__label} label="Существующие розничные клиенты" />

        <Checkbox className={s.checkbox__label} label="Приглашенные розничные продавцы" />

        <Checkbox className={s.checkbox__label} label="Подписчики" />

        <Checkbox className={s.checkbox__label} label="Только для выбранных групп клиентов" />

        <Checkbox className={s.checkbox__label} label="Новые розничные продавцы" />
      </div>
    </div>

    <form className={s.btn__form} action="">
      <div className={s.btnRow}>
        <Button className="uix-x-button-secondary">ДЕАКТИВИРОВАТЬ</Button>

        <Button className="uix-x-button-cancel">УДАЛИТЬ</Button>
      </div>

      <Button className="uix-x-button-thirdly">Обновить</Button>
    </form>
  </CommonBrandLayout>
);
