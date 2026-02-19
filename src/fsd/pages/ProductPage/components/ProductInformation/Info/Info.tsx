import { FC, useState } from 'react';

import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { ArrowTopIcon } from '@/fsd/pages/BrandPages/BrandAuthorizedUser/icons/ArrowTopIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './Info.module.scss';

interface IProps {
  description: string;
  showcase: IShowcasePublic;
  isBrandNameErrorModalVisible: boolean;
  setIsBrandNameErrorModalVisible: (flag: boolean) => void;
}

export const Info: FC<IProps> = ({
  description,
  showcase,
  isBrandNameErrorModalVisible,
  setIsBrandNameErrorModalVisible
}) => {
  const [isAccordionInformationVisible, setIsAccordionInformationVisible] = useState(true);

  return (
    <div className={s.accordionInformation}>
      <Title
        className={s.header__product}
        type="h4"
        onClick={() => setIsAccordionInformationVisible(!isAccordionInformationVisible)}
      >
        Информация о товаре
        <ArrowTopIcon className={isAccordionInformationVisible ? '' : s.arrowIcon} />
      </Title>

      {isAccordionInformationVisible && (
        <div className={s.accordion}>
          <div className={s.priceMismatch}>
            <p className={s.text}>
              Каталог или цены на товары “{showcase.shop_name}” не соответствуют действительности?
            </p>

            <p
              className={s.letUsKnow}
              onClick={() => setIsBrandNameErrorModalVisible(!isBrandNameErrorModalVisible)}
            >
              Дайте нам знать
            </p>
          </div>

          <p className={s.description}>{description}</p>
        </div>
      )}
    </div>
  );
};
