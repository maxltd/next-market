import Image from 'next/image';
import { FC } from 'react';

import { ChevronLeftIcon } from '@/fsd/shared/assets/icons/ChevronLeftIcon';
import { CommonHelpCenterLayout } from '@/fsd/widgets/layouts/CommonHelpCenterLayout';
import { Button } from '@/uix/components/buttons';

import s from './HelpCenterSellerErrorPage.module.scss';

export const HelpCenterSellerErrorPage: FC = () => (
  <CommonHelpCenterLayout>
    <div className={s.row}>
      <div className={s.breadcrumbs}>
        <p className={s.titleBreadcrumbs}>Справочный центр</p>

        <ChevronLeftIcon />

        <p className={s.titleBreadcrumbs}>Для продавцов</p>

        <ChevronLeftIcon />

        <p className={`${s.titleBreadcrumbs} ${s.titleLast}`}>Ваши заказы</p>
      </div>

      <div>
        <h1 className={s.title}>Как мне сообщить о поврежденных или пропавших товарах?</h1>
      </div>

      <p className={s.absoluteText}>29 апреля 2023</p>
    </div>

    <div className={s.blogContent}>
      <div className={s.item}>
        <p className={s.entrytext}>
          В случае возникновения проблем с вашим заказом Orderchamp важно{' '}

          <b>сообщить о проблеме в течение 4 рабочих дней</b> после запланированного или
          фактического прибытия. Это можно сделать через ваш бэк-офис.
        </p>

        <p className={s.divider}>Любые вопросы, связанные с:</p>

        <p className={s.listItem}>Недоставка товара</p>

        <p className={s.listItem}>Бракованный товар</p>

        <p className={s.listItem}>Поврежденные товары</p>

        <p className={s.listItem}>Контрафактные товары</p>

        <p className={s.listItem}>Искажение товаров</p>

        <p className={s.listItem}>Доставлен не тот товар</p>

        <p className={s.listItem}>Нужно немедленно сообщить</p>

        <Image
          className={s.image}
          src="/assets/images/crop.png"
          alt="temp-image"
          width={800}
          height={383}
        />

        <h3 className={s.titleMain}>Как сообщить о проблеме?</h3>

        <p className={s.listItemTwo}>1. войдите в свою учетную запись MONO</p>

        <p className={s.listItemTwo}>2. нажмите на значок учетной записи</p>

        <p className={s.listItemTwo}>3. в меню нажмите «Заказы»</p>

        <p className={s.listItemTwo}>4. нажмите на заказ, с которым у вас возникла проблема</p>

        <p className={s.listItemTwo}>
          5. нажмите кнопку «сообщить о проблеме» в правом верхнем углу
        </p>

        <Image
          className={s.image}
          src="/assets/images/crop.png"
          alt="temp-image"
          width={800}
          height={112}
        />

        <div className={s.list}>
          <p className={s.listItemTwo}>1. Выберите вашу проблему</p>

          <p className={s.listItemTwo}>2. Загружайте фото при необходимости</p>

          <p className={s.listItemTwo}>
            3. Расскажите нам больше о проблемах, с которыми вы столкнулись
          </p>
        </div>

        <h5 className={s.entrytext}>
          <b>Пожалуйста, обратите внимание:</b> только проблемы, о которых сообщается через наш
          портал, будут обработаны и доведены до сведения бренда. Если вы работаете с брендом
          непосредственно с платформы - Orderchamp не несет ответственности за последующие действия,
          связанные с этим заказом. Некоторые проблемы отправляются непосредственно брендам
          (поврежденные /отсутствующие, бракованные, неправильные товары).
        </h5>

        <h3 className={s.titleMain}>
          Сообщать о проблемах в течение 4 рабочих дней после запланированного или фактического
          прибытия
        </h3>

        <p className={s.entrytext}>
          Обо всех пропавших или поврежденных товарах необходимо сообщать в течение 4 рабочих дней с
          момента запланированного или фактического прибытия. В случае повреждения товаров,
          пожалуйста, сохраните их на случай, если бренд попросит вернуть товар или будет проведено
          расследование по поводу доставки.
        </p>
      </div>

      <div className={s.itemTwo}>
        <div className={s.itemTwoContent}>
          <h3 className={s.subtitle}>Вопросы по этой теме</h3>

          <h6 className={s.subtext}>Как сообщить о повреждении или недостаче продукции?</h6>

          <h6 className={s.subtext}>Есть ли у вас отзывы о каталоге бренда или ценах?</h6>

          <h6 className={s.subtext}>Каковы пороги бесплатной доставки?</h6>

          <h6 className={s.subtext}>Могу ли я вернуть свою продукцию?</h6>

          <h6 className={s.subtext}>Вопрос о конкретном продукте?</h6>
        </div>

        <Button className="uix-x-button-primary-solid">смотреть больше</Button>
      </div>
    </div>

    <h5 className={s.thesubtitle}>Была ли эта статья полезной?</h5>

    <div className={s.btns}>
      <Button className="uix-x-button-secondary">да</Button>

      <Button className="uix-x-button-secondary">нет</Button>
    </div>

    <p className={s.greytext}>15 из 22 сочли это полезным</p>

    <div className={s.empty} />
  </CommonHelpCenterLayout>
);
