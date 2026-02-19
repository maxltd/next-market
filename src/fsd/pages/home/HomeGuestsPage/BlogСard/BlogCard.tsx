import { FC } from 'react';

import { Text } from '@/fsd/shared/ui/Typography/Text';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import Image from 'next/image';
import s from './BlogCard.module.scss';

interface IProps {
  blogSection: string;
  article: string;
}

export const BlogCard: FC<IProps> = ({ blogSection, article }) => (
  <section className={s.blog_card}>
    <Image className={s.image} src="/assets/images/crop.png" alt="card" width={336} height={224} />

    <Text style="p4" className={s.blog_card__title}>
      {blogSection}
    </Text>

    <Title type="h7" className={s.article}>
      {article}
    </Title>
  </section>
);
