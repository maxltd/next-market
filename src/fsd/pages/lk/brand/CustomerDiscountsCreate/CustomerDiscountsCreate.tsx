import { Radio as RadioMantine } from '@mantine/core';
import { FC, useState } from 'react';

import { Checkbox } from '@/fsd/shared/ui';
import { Radio } from '@/fsd/shared/ui/Radio';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';
import { SmartTextField } from '@/uix/components/inputs/SmartTextField';

import { ReturnBackButton } from '../components';

import s from './CustomerDiscountsCreate.module.scss';

export const CustomerDiscountsCreate: FC = () => {
  const [optionsValue, setOptionsValue] = useState('');
  const [clientGroup, setClientGroup] = useState('');

  return (
    <CommonBrandLayout classNameChildren={s.section}>
      <ReturnBackButton
        className={s.returnBackButton}
        href="/lk/brand/discounts"
        linkText="Скидки заказчикам"
        heading="Создать новую скидку"
      />

      <div className={s.columns}>
        <div className={s.left}>
          <Title type="h5">Настройки</Title>

          <Text>
            Вознаграждайте своих клиентов за большие покупки. Установите бонусы за объем, чтобы
            получать большие заказы и повышать маржу существующих или новых клиентов. Увеличение
            объема будет учитываться во всех заказах.
          </Text>
        </div>

        <div className={s.right}>
          <Text className={s.heading}>
            Изменения в скидках на витрине вашего магазина может занять несколько минут.
          </Text>

          <SmartTextField preset="input" label="Название*" placeholder="Скидка 1" />

          <div className={s.row}>
            <SmartTextField preset="input" label="Скидка" suffix="%" />

            <SmartTextField preset="input" label="Минимальная стоимость заказа" suffix="РУБ" />
          </div>

          <div className={s.box}>
            <RadioMantine.Group onChange={setOptionsValue} value={optionsValue}>
              <Radio className={s.customcheckbox} label="Всегда активен" value="active" />

              <Radio
                className={s.customcheckbox}
                label="Действует в течение ограниченного периода"
                value="active_current_time"
              />
            </RadioMantine.Group>
          </div>

          <Checkbox label="Действует только при первом заказе" />
        </div>
      </div>

      <div className={s.columns}>
        <div className={s.left}>
          <Title type="h5">Группы клиентов</Title>

          <Text>
            Выберите группы клиентов, которые получат скидку. Если скидка составляет 5% или выше, мы
            автоматически отправим сообщение продавцу.
          </Text>
        </div>

        <div className={s.right}>
          <Title type="h6">Кто получит эту скидку?</Title>

          <RadioMantine.Group onChange={setClientGroup} value={clientGroup}>
            <Radio
              className={s.customcheckbox}
              label="Все розничные продавцы"
              value="all_sellers"
            />

            <Radio
              className={s.customcheckbox}
              label="Существующие розничные клиенты"
              value="existed_clients"
            />

            <Radio
              className={s.customcheckbox}
              label="Приглашенные розничные продавцы"
              value="refferals_customers"
            />

            <Radio className={s.customcheckbox} label="Подписчики" value="active" />

            <Radio
              className={s.customcheckbox}
              label="Только для выбранных групп клиентов"
              value="only_chosen_clients"
            />

            <Radio
              className={s.customcheckbox}
              label="Новые розничные продавцы"
              value="new_retail_sellers"
            />
          </RadioMantine.Group>
        </div>
      </div>

      <Button className="uix-x-button-thirdly">СОЗДАТЬ</Button>
    </CommonBrandLayout>
  );
};
