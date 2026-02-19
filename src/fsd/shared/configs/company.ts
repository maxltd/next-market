interface ICompanyRequisites {
  company_name: string;
  inn: string;
  account_number: string;
  bank_name: string;
  bank_bik: string;
  correspondent_account: string;
}

export const COMPANY_REQUISITES: ICompanyRequisites = {
  company_name: 'ООО “Монорус”',
  inn: '9723121853',
  account_number: '40702810810000867730',
  bank_name: 'АО “Тинькофф Банк”',
  bank_bik: '044525974',
  correspondent_account: '30101810145250000974'
};
