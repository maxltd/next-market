import { useSession } from 'next-auth/react';
import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { ICategory } from '@/fsd/entities/categories/model/types';
import { IProductPublic } from '@/fsd/entities/products/model/types';
import { IShowcasePublic } from '@/fsd/entities/showcases/model/types';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { CardUnautorized2 } from '@/fsd/widgets/ProductCards/CardUnautorized2';
import { Button } from '@/uix/components/buttons';

import { RegistrationModal } from '../../../home/HomeGuestsDarkPage/modal/RegistrationModal';

import s from './BrandSelection.module.scss';

interface IProps {
  products: IProductPublic[];
  showcase: IShowcasePublic;
  brandCategories: ICategory[];
}

export const BrandSelection: FC<IProps> = ({ products, showcase, brandCategories }) => {
  const { data: session } = useSession();

  const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);

  const isBlured = !!session;

  return (
    <>
      <section className={s.section}>
        <div className={s.wrapper}>
          {products.map((product) => (
            <div key={product.id} className={s.cardWrapper}>
              <CardUnautorized2
                title={product.title}
                imageUrl={product.main_photo_file?.path}
                isBlured={isBlured}
              />
            </div>
          ))}

          <div className={s.cardWrapper} />

          <div className={s.cardWrapper} />
        </div>
      </section>

      <div className={s.subcategoriesForm_content}>
        <Title className={s.sectionTitle}>{showcase.shop_name} продает:</Title>

        <div className={s.subcategoriesForm}>
          {brandCategories.map((c) => (
            <Text className={s.subcategory} style="p4" key={c.id}>
              {c.title}
            </Text>
          ))}
        </div>

        {!session && (
          <div className={s.brandInfoSection}>
            <Text>
              {`${showcase.shop_name} предлагает более ${
                showcase.published_products_count ?? 1
              } товаров. Зарегистрируйтесь, чтобы увидеть больше.`}
            </Text>

            <Button
              className="uix-x-button-thirdly"
              onClick={() => setIsRegisterModalVisible(true)}
            >
              Зарегистрироваться
            </Button>
          </div>
        )}
      </div>

      {!session && (
        <RegistrationModal
          userType={EUserType.buyer}
          opened={isRegisterModalVisible}
          onClose={() => setIsRegisterModalVisible(false)}
        />
      )}
    </>
  );
};
