import { FC } from 'react';

import { Title } from '@/fsd/shared/ui/Typography/Title';

import { FaqItem } from './components/FaqItem';

import { useGetAccrodionQuery } from '@/fsd/request/faq/accordionApi/accordionApi';
import s from './FAQ.module.scss';

export const FAQ: FC = () => {
  const { data: accordionList } = useGetAccrodionQuery();

  const accordionData = accordionList?.list || [];

  return (
    <section className={s.faqSection}>
      <Title type="h3" className={s.faqTitle}>
        Часто задаваемые вопросы
      </Title>

      {accordionData.map(({ id, question, answer }) => (
        <div key={id} className={s.faqItems}>
          <FaqItem answer={answer} question={question} />
        </div>
      ))}
    </section>
  );
};
