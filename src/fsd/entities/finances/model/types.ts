export interface IBankAccount {
  id: string;
  user_id: string;
  current_account_number: string | null;
  bank_bik: string | null;
  bank_name: string | null;
  correspondent_bank_account: string | null;
  cardholder_name: string | null;
  created_at: string;
  updated_at: string;
}
