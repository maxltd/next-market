import { EUserType } from '../../accounts/model/types';
import { ICurrentAccountResponse } from '../../accounts/store';
import { IBrandAccountOwned } from '../model/types';

export const getRedirectUrlForIncompletedRegister = (
  account: IBrandAccountOwned
): string | null => {
  if (!account.is_register_finished) {
    if (!account.register_step) {
      return '/welcome/brand/business-categories';
    }

    if (account.register_step === 1) {
      return '/welcome/brand/retailers';
    }

    if (account.register_step === 2) {
      return '/welcome/brand/annual-turnover';
    }

    if (account.register_step === 3) {
      return '/welcome/brand/about';
    }

    if (account.register_step === 4) {
      return '/welcome/brand/company-details';
    }

    if (account.register_step === 5) {
      return '/welcome/brand/company-location';
    }
  }

  return null;
};

export const checkCurrentAccountStatus = (response?: ICurrentAccountResponse): string | null => {
  if (!response) {
    throw new Error('Fail loading profile');
  }

  const { user, accountBrand } = response.data;

  if (user.type !== EUserType.brand) {
    return '/';
  }

  if (!accountBrand) {
    throw new Error('Fail loading profile');
  }

  return getRedirectUrlForIncompletedRegister(accountBrand);
};
