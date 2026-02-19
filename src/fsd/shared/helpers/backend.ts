import { EUserType } from '@/fsd/entities/accounts/model/types';
import { ICurrentAccountResponse } from '@/fsd/entities/accounts/store';

export const checkCurrentAccountStatus = (response?: ICurrentAccountResponse): string | null => {
  if (!response) {
    throw new Error('Fail loading profile');
  }

  const { user, accountBuyer, accountBrand } = response.data;

  if (user.type === EUserType.buyer) {
    if (!accountBuyer) {
      throw new Error('Fail loading profile');
    }

    if (!accountBuyer.is_register_finished) {
      if (!accountBuyer.register_step) {
        return '/welcome/buyer/business-categories';
      }

      if (accountBuyer.register_step === 1) {
        return '/welcome/buyer/shops';
      }

      if (accountBuyer.register_step === 2) {
        return '/welcome/buyer/purchases';
      }

      if (accountBuyer.register_step === 3) {
        return '/welcome/buyer/about';
      }

      if (accountBuyer.register_step === 4) {
        return '/welcome/buyer/company-details';
      }

      if (accountBuyer.register_step === 5) {
        return '/welcome/buyer/company-location';
      }

      if (accountBuyer.register_step === 6) {
        return '/welcome/buyer/favorite-categories';
      }
    }
  }

  if (user.type === EUserType.brand) {
    if (!accountBrand) {
      throw new Error('Fail loading profile');
    }

    if (!accountBrand.is_register_finished) {
      if (!accountBrand.register_step) {
        return '/welcome/brand/business-categories';
      }

      if (accountBrand.register_step === 1) {
        return '/welcome/brand/retailers';
      }

      if (accountBrand.register_step === 2) {
        return '/welcome/brand/annual-turnover';
      }

      if (accountBrand.register_step === 3) {
        return '/welcome/brand/about';
      }

      if (accountBrand.register_step === 4) {
        return '/welcome/brand/company-details';
      }

      if (accountBrand.register_step === 5) {
        return '/welcome/brand/company-location';
      }
    }
  }

  return null;
};
