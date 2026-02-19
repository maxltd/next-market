import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC } from 'react';

import { EmailIcon } from '@/fsd/shared/assets/icons/EmailIcon';
import { HandsetIcon } from '@/fsd/shared/assets/icons/HandsetIcon';

import s from './Footer.module.scss';

export const Footer: FC = () => {
  const pathname = usePathname();

  return (
    <footer className={s.footer}>
      <div className={s.footerSection}>
        <div className={s.footerColumn}>
          <div className={s.footerTitle}>Информация</div>

          <nav>
            <Link className={s.footerLink} href="">
              Справочный центр
            </Link>

            <Link className={s.footerLink} href="">
              Заказы
            </Link>

            <Link className={s.footerLink} href="">
              Доставка
            </Link>

            <Link className={s.footerLink} href="">
              Поставщикам
            </Link>
          </nav>
        </div>

        <div className={s.footerColumn}>
          <div className={s.footerTitle}>Маркетпллейс</div>

          <nav>
            <Link className={s.footerLink} href="">
              Все бренды
            </Link>

            <Link className={s.footerLink} href="">
              Список брендов
            </Link>

            <Link className={s.footerLink} href="">
              Заказать на THĒ MONO
            </Link>

            <Link className={s.footerLink} href="">
              Продавать на THĒ MONO
            </Link>

            <Link className={s.footerLink} href="">
              Пригласить поставщиков
            </Link>
          </nav>
        </div>

        <div className={s.footerColumn}>
          <div className={s.footerTitle}>THĒ MONO</div>

          <nav>
            <Link className={s.footerLink} href="">
              О нас
            </Link>

            <Link className={s.footerLink} href="">
              Вакансии
            </Link>

            <Link className={s.footerLink} href="">
              Блог
            </Link>
          </nav>
        </div>

        <div className={s.footerColumn}>
          <div className={s.footerTitle}>Возникли вопросы?</div>

          <nav>
            <div className={s.footerContact}>
              <EmailIcon />

              <Link className={s.footerLink} href="">
                Email: we@themono.ru
              </Link>
            </div>

            <div className={s.footerContact}>
              <HandsetIcon />

              <Link className={s.footerLink} href="tel:+79951631403">
                Телефон: +7 (995) 163 14 03
              </Link>
            </div>

            <p className={s.footerLinkSpecial}>Понедельник-пятница с 09:00 до 22:00</p>
          </nav>
        </div>
      </div>

      <section
        className={`${s.footerBottom} ${pathname === '/increasing-sales' ? s.footerMargin : ''}`}
      >
        <div className={s.footerBottomWrapper}>
          <div className={s.footerBottomContacts}>
            <div className={s.footerBottomRow}>
              <div className={s.footerBottomContacts__ooo}>ООО “Монорус”</div>

              <div className={s.footerBottomContacts__inn}>ИНН 9723121853</div>
            </div>

            <div className={s.footerBottomRow}>
              <div className={s.footerBottomContact}>
                <EmailIcon />

                <Link className={s.footerLink} href="">
                  Email: we@themono.ru
                </Link>
              </div>

              <div className={s.footerBottomContact}>
                <HandsetIcon />

                <Link className={s.footerLink} href="tel:+79951631403">
                  Телефон: +7 (995) 163 14 03
                </Link>
              </div>
            </div>
          </div>

          <div className={s.footerBottomInner}>
            <div className={s.footerBottomCopy}>Все права защищены © 2023 THĒ MONO</div>

            <nav className={s.footerBottomNav}>
              <a
                href="https://themono.notion.site/THE-MONO-223f7034a9ba46b2abe7fe82f38a90ef"
                target="_blank"
                className={s.footerText}
              >
                Политика персональных данных
              </a>

              <a
                href="https://themono.notion.site/THE-MONO-fc75290457e3447d8bed7a9de6feb9fa"
                target="_blank"
                className={s.footerText}
              >
                Оферта для покупателей
              </a>

              <a
                href="https://themono.notion.site/THE-MONO-9dac14cfff2c4de587a54bbbaea75b14"
                target="_blank"
                className={s.footerText}
              >
                Оферта для поставщиков
              </a>
            </nav>
          </div>
        </div>
      </section>
    </footer>
  );
};
