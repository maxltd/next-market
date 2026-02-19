import { FC } from 'react';

import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';

import Image from 'next/image';
import { SearchIcon } from '../categories/CategoryPage/InputSearch/icons/SearchIcon';
import { BlogCard } from '../home/HomeGuestsPage/BlogСard/BlogCard';
import s from './BlogPage.module.scss';

export const BlogPage: FC = () => (
  <CommonGuestLayout>
    <div className={s.row}>
      <div>
        <h1 className={s.title}>Блог THE MONO</h1>

        <p className={s.subtitle}>
          Учитесь, вдохновляйтесь и совершенствуйте свою бизнес-стратегию вместе с нашими
          специалистами по маркетингу
        </p>
      </div>

      <Image
        className={s.image}
        src="/assets/images/blog-image.jpg"
        alt="blog-image"
        width={340}
        height={340}
      />
    </div>

    <div className={s.blogContent}>
      <div className={s.inputWrapper}>
        <SearchIcon className={s.inputIcon} />

        <input type="text" placeholder="Введите запрос" className={s.input} />
      </div>

      <div className={s.blogRow}>
        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>

        <div className={s.blogItem}>
          <BlogCard article="*Название статьи" blogSection="*Раздел блога" />
        </div>
      </div>
    </div>

    <div className={s.empty} />
  </CommonGuestLayout>
);
