import { useRouter } from 'next/router';
import { FC } from 'react';

import { advantagesArray, advantagesArray2 } from '@/fsd/__mocks__/advantagesArray';
import { useGetShowcaseQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { HeadBrand } from '@/fsd/pages/BrandPages/components/HeadBrand/HeadBrand';
import { Comments } from '@/fsd/pages/home/HomeGuestsPage/Comments/Comments';
import { getQueryStringParam } from '@/fsd/shared/helpers/router';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { BrandWelcomeScreen } from '@/fsd/widgets/BrandWelcomeScreen';

import { AdvantagesCard } from './components/AdvantagesCard/AdvantagesCard';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';

import s from './WelcomePage.module.scss';

const WelcomePage: FC = () => {
  const router = useRouter();

  const uid = getQueryStringParam(router.query, 'uid');

  const { data: showcaseData } = useGetShowcaseQuery(uid || '', { skip: !uid });

  return (
    <>
      <Header />

      <section className={s.section}>
        <div className={s.wrapper}>
          <Title className={s.section__header} type="h3">
            Зачем покупать &#123;Название Магазина&#125; через THE MONO?
          </Title>

          <div className={s.advantages__section}>
            {advantagesArray.map(({ title, description }, index) => (
              <AdvantagesCard
                key={index}
                number={index + 1}
                title={title}
                description={description}
              />
            ))}
          </div>

          {showcaseData && (
            <HeadBrand
              className={s.headBrand}
              vkLogo={false}
              formBtn={false}
              hasFooter={false}
              showcase={showcaseData.data.showcase}
              brandAccount={showcaseData.data.brandAccount}
            />
          )}

          <div className={s.box}>
            <BrandWelcomeScreen />
          </div>

          <Title className={s.section__header} type="h3">
            Зачем покупать &#123;Название Магазина&#125; через THE MONO?
          </Title>

          <div className={s.advantages__section}>
            {advantagesArray2.map(({ title, description }, index) => (
              <AdvantagesCard
                key={index}
                number={index + 1}
                title={title}
                description={description}
              />
            ))}
          </div>

          <Comments />
        </div>
      </section>

      <Footer />
    </>
  );
};

export default WelcomePage;
