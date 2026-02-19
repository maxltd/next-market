type TStepsCount = 0 | 1 | 2 | 3 | 4;

export type TStep = 'address' | 'payment' | 'done';

const CHECKOUT_STEPS_BY_PATH: Record<string, TStepsCount> = {
  address: 1,
  payment: 2,
  done: 4
};

export const getCurrentStep = (slug: TStep): TStepsCount =>
  CHECKOUT_STEPS_BY_PATH[slug] ? CHECKOUT_STEPS_BY_PATH[slug] : 1;
