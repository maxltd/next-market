export type TApiSuccessResponse<T> = {
  success: boolean;
  data: T;
};

export type TApiEmptySuccessResponse = {
  success: boolean;
};
