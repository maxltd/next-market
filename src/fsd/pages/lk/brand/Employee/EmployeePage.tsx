import { FC, useState } from 'react';

import { Box } from '@/fsd/shared/ui/Box';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CommonBrandLayout } from '@/fsd/widgets/layouts/CommonBrandLayout';
import { Button } from '@/uix/components/buttons';

import { CompleteSteps, ReturnBackButton } from '../components';

import s from './EmployeePage.module.scss';

export const EmployeePage: FC = () => {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive((active) => !active);
  };
  return (
    <CommonBrandLayout>
      <CompleteSteps withRow />

      <ReturnBackButton linkText="Настройки" heading="Пользователи" />

      <div className={s.columns}>
        <div className={s.left}>
          <Title type="h5">Учетные записи и разрешения</Title>

          <Text>Добавляйте новых сотрудников и управляйте их разрешениями.</Text>
        </div>

        <div className={s.right}>
          <Box className={s.box}>
            <Title type="h5">Ваш аккаунт</Title>

            <Title type="h6" className={s.name}>
              Данил Оллен
            </Title>

            <Text className={s.mail}>danilkochneff652@gmail.com</Text>

            <Button className="uix-x-button-secondary uix-x-button-margin-top-medium">
              ИЗМЕНИТЬ СВОЙ АККАУНТ
            </Button>
          </Box>

          <Box onClick={handleClick} className={s.box}>
            <div className={s.boxFlex}>
              <Title type="h6">Сотрудники</Title>

              <Button className="uix-x-button-thirdly" disabled={!active}>
                ДОБАВИТЬ СОТРУДНИКА
              </Button>
            </div>

            {active ? (
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>
                      <Text>Имя</Text>
                    </th>

                    <th>
                      <Text>Последний вход в</Text>
                    </th>

                    <th>
                      <Text>Разрешения</Text>
                    </th>

                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td className={s.special}>
                      <Text>Данил Оллен</Text>

                      <p className={s.status}>Владелец</p>
                    </td>

                    <td>
                      <Text>12 сент 2023 в 11:23</Text>
                    </td>

                    <td>
                      <Text>Полные разрешения</Text>
                    </td>

                    <td>
                      <Button className="uix-x-button-secondary">РЕДАКТИРОВАТЬ</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <Title type="h5" className={s.heading}>
                Скоро станет доступно
              </Title>
            )}
          </Box>
        </div>
      </div>
    </CommonBrandLayout>
  );
};
