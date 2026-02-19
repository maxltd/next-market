import { FC } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import { ReturnBackButton } from '../components';

import s from './CustomerDiscountsEdit.module.scss';

const CustomerDiscountsEdit: FC = () => (
  <CommonBrandLayout>
    <div className={s.header}>
      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand/discounts"
        linkText="Скидки заказчикам"
        heading="Изменить скидку"
      />
    </div>

    <div className={s.section}>
      <div className={s.subsection}>
        <Title className={s.section__header} type="h5">
          Настройки
        </Title>

        <p className={s.text}>
          Вознаграждайте своих клиентов за большие покупки. Установите бонусы за объем, чтобы
          получать большие заказы и повышать маржу существующих или новых клиентов. Увеличение
          объема будет учитываться во всех заказах.
        </p>
      </div>

      <div className={s.changesInDiscounts_row}>
        <p className={s.header_text}>
          Изменения в скидках на витрине вашего магазина может занять несколько минут.
        </p>

        <SmartTextField preset="input" placeholder="Скидка 1" label="Название*" />

        <div className={s.form_input}>
          <SmartTextField preset="input" label="Скидка" suffix="%" />

          <SmartTextField preset="input" label="Минимальная стоимость заказа" suffix="РУБ" />
        </div>

        <div className={s.checkbox__section}>
          <Checkbox className={s.checkbox__label} label="Всегда активен" />

          <Checkbox
            className={s.checkbox__label}
            label="Действует в течение ограниченного периода"
          />
        </div>

        <Checkbox className={s.checkbox__label__1} label="Действует только при первом заказе" />
      </div>
    </div>

    <div className={s.section}>
      <div className={s.subsection}>
        <Title className={s.section__header} type="h5">
          Группы клиентов
        </Title>

        <p className={s.text}>
          Выберите группы клиентов, которые получат скидку. Если скидка составляет 5% или выше, мы
          автоматически отправим сообщение продавцу.
        </p>
      </div>

      <div className={s.discount_row}>
        <Title type="h5">Кто получит эту скидку?</Title>

        <div className={s.checkbox__wrapper}>
          <Checkbox className={s.checkbox__label} label="Все розничные продавцы" />

          <Checkbox className={s.checkbox__label} label="Существующие розничные клиенты" />

          <Checkbox className={s.checkbox__label} label="Приглашенные розничные продавцы" />

          <Checkbox className={s.checkbox__label} label="Подписчики" />

          <Checkbox className={s.checkbox__label} label="Только для выбранных групп клиентов" />

          <Checkbox className={s.checkbox__label} label="Новые розничные продавцы" />
        </div>

        <div className={s.customerGroups}>
          <Title type="h5">Выберите группы клиентов</Title>

          <Checkbox className={s.checkbox__label} label="Группа 1" />

          <Checkbox className={s.checkbox__label} label="Группа 2" />
        </div>
      </div>
    </div>

    <div className={s.btn__form}>
      <div className={s.btns}>
        <Button preset="secondary">ДЕАКТИВИРОВАТЬ</Button>

        <Button className="uix-x-button-primary-solid uix-x-button-cancel">УДАЛИТЬ</Button>
      </div>

      <Button preset="thirdly">ОБНОВИТЬ</Button>
    </div>
  </CommonBrandLayout>
);

export default CustomerDiscountsEdit;
