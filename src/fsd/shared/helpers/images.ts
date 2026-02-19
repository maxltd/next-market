import { ImageLoaderProps } from 'next/image';

import { BASE_URL } from '../configs/domains';

export const imageLoader = ({ src }: Pick<ImageLoaderProps, 'src'>) => {
  try {
    return new URL(src).href;
  } catch (e) {
    return new URL(src, BASE_URL).href;
  }
};
