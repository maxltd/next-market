export const extractNumber = (v?: string | number | null) => {
  switch (typeof v) {
    case 'number':
      return v;

    case 'string':
      const parsedValue = parseInt(v);

      return isNaN(parsedValue) ? null : parsedValue;
  }

  return null;
};
