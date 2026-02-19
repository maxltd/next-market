import { createFormContext } from '@mantine/form';

interface FormValues {
  price: number | null;
}

// eslint-disable-next-line import/no-unused-modules
export const [FormProvider, useFormContext, useForm] = createFormContext<FormValues>();
