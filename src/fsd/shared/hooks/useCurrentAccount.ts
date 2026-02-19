import { useSelector } from 'react-redux';

import { useGetCurrentAccountQuery } from '@/fsd/entities/accounts/store';
import { getAuthToken } from '@/fsd/entities/auth/store/auth.slice';

export const useCurrentAccount = () => {
  const accessToken = useSelector(getAuthToken);
  const isAuthorized = Boolean(accessToken);
  const {
    data: accountData,
    refetch,
    isLoading
  } = useGetCurrentAccountQuery(null, { skip: !isAuthorized });

  const user = accountData?.data.user ?? null;
  const profile = accountData?.data.profile ?? null;
  const accountBrand = accountData?.data.accountBrand ?? null;
  const accountBuyer = accountData?.data.accountBuyer ?? null;
  const brandContractFile = accountData?.data.brandContractFile ?? null;
  const categoriesBrand = accountData?.data.categoriesBrand ?? null;
  const categoriesBuyer = accountData?.data.categoriesBuyer ?? null;

  return {
    isAuthorized,
    accessToken,
    user,
    profile,
    accountBrand,
    accountBuyer,
    brandContractFile,
    categoriesBrand,
    categoriesBuyer,
    isCurrentAccountLoading: isLoading,
    refetchCurrentAccount: refetch
  };
};
