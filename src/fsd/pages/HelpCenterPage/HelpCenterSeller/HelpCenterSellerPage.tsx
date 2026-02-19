import Link from 'next/link';
import { FC, useState } from 'react';

import { ChevronDownIcon } from '@/fsd/shared/assets/icons/ChevronDownIcon';
import { SearchIcon } from '@/fsd/shared/assets/icons/SearchIcon';
import { CommonHelpCenterLayout } from '@/fsd/widgets/layouts/CommonHelpCenterLayout';
import { Button } from '@/uix/components/buttons';

import s from './HelpCenterSellerPage.module.scss';

export const HelpCenterSellerPage: FC = () => {
  const [accordionIsActive, setAccordionIsActive] = useState(true);

  return (
    <CommonHelpCenterLayout>
      <div className={s.row}>
        <div>
          <h1 className={s.title}>Для продавцов</h1>
        </div>
      </div>

      <div className={s.blogContent}>
        <div className={s.inputWrapper}>
          <SearchIcon className={s.inputIcon} />

          <input type="text" placeholder="Введите запрос" className={s.input} />
        </div>

        <div className={s.sectionRow}>
          <div className={s.item}>
            <div className={s.itemFlex}>
              <p className={s.titleItem}>Покупка на МОНО</p>

              <ChevronDownIcon />
            </div>
          </div>

          <div className={s.item}>
            <div className={s.itemFlex} onClick={() => setAccordionIsActive(!accordionIsActive)}>
              <p className={s.titleItem}>Ваши заказы</p>

              <ChevronDownIcon className={accordionIsActive ? s.icon : ''} />
            </div>

            {!!accordionIsActive && (
              <div className={s.dropdownContent}>
                <Link href="/help-center/seller-error" className={s.subtitleItem}>
                  Как сообщить о повреждении или недостаче продукции?
                </Link>

                <Link href="#" className={s.subtitleItem}>
                  Есть ли у вас отзывы о каталоге бренда или ценах?
                </Link>

                <Link href="#" className={s.subtitleItem}>
                  Есть ли у вас отзывы о каталоге бренда или ценах?
                </Link>

                <Link href="#" className={s.subtitleItem}>
                  Каковы пороги бесплатной доставки?
                </Link>

                <Link href="#" className={s.subtitleItem}>
                  Могу ли я вернуть свою продукцию?
                </Link>

                <Link href="#" className={s.subtitleItem}>
                  Вопрос о конкретном продукте?
                </Link>

                <Button
                  element={Link}
                  href="/help-center/seller-orders"
                  className="uix-x-button-thirdly"
                >
                  показать все 12 вопросов
                </Button>
              </div>
            )}
          </div>

          <div className={s.item}>
            <div className={s.itemFlex}>
              <p className={s.titleItem}>Покупки</p>

              <ChevronDownIcon />
            </div>
          </div>

          <div className={s.item}>
            <div className={s.itemFlex}>
              <p className={s.titleItem}>Настройки аккаунта</p>

              <ChevronDownIcon />
            </div>
          </div>

          <div className={s.item}>
            <div className={s.itemFlex}>
              <p className={s.titleItem}>Доставка</p>

              <ChevronDownIcon />
            </div>
          </div>

          <div className={s.item}>
            <div className={s.itemFlex}>
              <p className={s.titleItem}>Бонусы</p>

              <ChevronDownIcon />
            </div>
          </div>
        </div>
      </div>

      <div className={s.empty} />
    </CommonHelpCenterLayout>
  );
};
