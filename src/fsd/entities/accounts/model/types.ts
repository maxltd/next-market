export enum EUserType {
  buyer = 'buyer',
  brand = 'brand'
}

export interface IUser {
  id: string;
  email: string;
  email_verified: boolean | null;
  type: EUserType | null;
  created_at: string;
}

export interface IProfile {
  company_name: string | null;
  country_id: number | null;
  company_legal_address: string | null;
  street: string | null;
  house_number: string | null;
  postcode: string | null;
  city: string | null;
}
