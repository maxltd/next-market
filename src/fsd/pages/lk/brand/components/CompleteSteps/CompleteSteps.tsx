import { FC } from 'react';

import { StepsForAccountPrepare } from '@/fsd/widgets/brand/StepsForAccountPrepare';

import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import s from './CompleteSteps.module.scss';

interface IProps {
  withRow?: boolean;
}

export const CompleteSteps: FC<IProps> = ({ withRow }) => {
  const { accountBrand } = useCurrentAccount();

  let passedSteps = 0;

  if (accountBrand) {
    if (accountBrand.is_contract_accepted || accountBrand.is_register_finished) {
      passedSteps++;
    }

    if (accountBrand.is_products_added) {
      passedSteps++;
    }

    if (accountBrand.is_showcase_ready) {
      passedSteps++;
    }

    if (accountBrand.is_delivery_information_exists) {
      passedSteps++;
    }

    if (accountBrand.is_showcase_published) {
      passedSteps++;
    }

    if (accountBrand.is_bank_details_added) {
      passedSteps++;
    }
  }

  return (
    <>
      <div className={s.header}>
        <div className={s.wrapper}>
          <p className={s.title}>Настройте свою учетную запись</p>

          <p className={s.subtitle}>
            Выполните эти 6 шагов, чтобы начать свое приключение в THE MONO.
          </p>
        </div>

        <p className={s.step}> {passedSteps}/6</p>
      </div>

      {withRow && <StepsForAccountPrepare className={s.stepsRow} />}
    </>
  );
};
