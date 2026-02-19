export const writeRange = (n: number) => {
  const array: string[] = [];

  for (let i = 0; i <= n; i++) {
    array.push(String(i));
  }

  return array;
}
