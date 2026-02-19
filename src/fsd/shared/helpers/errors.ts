import { AxiosError } from 'axios';

export type TValidationMappedErrors = Record<string, string>;

interface IBadRequestMessage {
  children: unknown[];
  constraints: TValidationMappedErrors;
  property: string;
}

interface IRtkQueryError {
  data: IBadRequest;
  status: number;
}

interface IBadRequest {
  error: string;
  message: IBadRequestMessage[];
  statusCode: number;
}

interface IError {
  code: number;
  details?: TValidationMappedErrors;
  message: string;
}

export const getSyntheticError = (
  message: string,
  code?: number,
  details?: TValidationMappedErrors
): IError => ({ code: code ?? 0, message, details });

export const extractSyntheticErrorFromApi = (e: Error | AxiosError | IRtkQueryError | unknown) => {
  let data: IBadRequest | undefined =
    e instanceof AxiosError && e.response ? e.response?.data : undefined;

  if (!data && e && (e as IRtkQueryError).data?.statusCode) {
    data = (e as IRtkQueryError).data;
  }

  if (data?.statusCode === 400) {
    return getSyntheticError(
      data.error,
      data.statusCode,
      data.message.reduce<TValidationMappedErrors>((acc, err) => {
        acc[err.property] = Object.values(err.constraints)[0];

        return acc;
      }, {})
    );
  }

  console.error(e);

  return null;
};
