import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Button } from '@/uix/components/buttons';

import s from './BrandInfoSection.module.scss';

export const BrandInfoSection: FC = () => (
  <div className={s.brandInfoSection}>
    <Text style="p2">
      Каталог или цены на товары “Название бренда” не соответствуют <br /> действительности?
    </Text>

    <Button preset="thirdly">ДАЙТЕ НАМ ЗНАТЬ</Button>
  </div>
);
