import { createFormContext } from '@mantine/form';

import { EOrderPaymentType } from '@/fsd/entities/orders/model/order';

interface IFormValues {
  address: {
    company_name: string;
    country_id: string;
    city: string;
    postcode: string;
    street: string;
    house_number: string;
    office: string;
  };
  payment: {
    payment_type: EOrderPaymentType | string;
  };
}

export const initialValues: IFormValues = {
  address: {
    company_name: '',
    country_id: '',
    city: '',
    postcode: '',
    street: '',
    house_number: '',
    office: ''
  },
  payment: {
    payment_type: ''
  }
};

export const [FormProvider, useFormContext, useForm] = createFormContext<IFormValues>();
