export type TAuthJwtResponse = {
  accessToken: string;
  refreshToken: string;
};

export interface IPasswordUpdateRequest {
  password: string;
  password_new: string;
  password_new_confirm: string;
}
