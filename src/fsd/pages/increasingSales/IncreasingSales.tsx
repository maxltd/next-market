import Image from 'next/image';
import { FC, useState } from 'react';

import { EUserType } from '@/fsd/entities/accounts/model/types';
import { LoginModal } from '@/fsd/shared/ui/Modal/LoginModal';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { RegistrationForm } from '@/fsd/widgets/RegistrationForm/RegistrationForm';
import { CommonGuestLayout } from '@/fsd/widgets/layouts/CommonGuestLayout';
import { Button } from '@/uix/components/buttons';

import { RegistrationModal } from '../home/HomeGuestsDarkPage/modal/RegistrationModal';
import { FaqItem } from '../home/HomeGuestsPage/FAQ/components/FaqItem';
import { Slider } from './components/Slider';

import s from './IncreasingSales.module.scss';

const categories = [
  {
    name: 'Одежда',
    image: '/assets/images/landing/cloth.png',
    background: '#F9F3F1',
    description:
      'Добро пожаловать в мир стиля и моды! Раздел «Одежда» — это источник вдохновения для всех, кто ценит красоту и индивидуальность в одежде.'
  },
  {
    name: 'Дом и быт',
    image: '/assets/images/landing/home-and-life.png',
    background: '#EBEEF0',
    description:
      'Наши дома — это место, где мы создаём уют, выражаем свою индивидуальность и делаем нашу жизнь более комфортной. В разделе «Дом и быт» можно найти все необходимое для обустройства дома и создания идеальной атмосферы.'
  },
  {
    name: 'Для детей',
    image: '/assets/images/landing/kids.png',
    background: '#EAEDE6',
    description:
      'Наши маленькие чемпионы заслуживают только лучшего! В разделе «Для детей» нашей платформы мы предоставляем широкий ассортимент товаров, специально созданных для детей всех возрастов, чтобы помочь им расти, учиться и развиваться с радостью.'
  },
  {
    name: 'Украшения',
    image: '/assets/images/landing/Decorations.png',
    background: '#F8EEEB',
    description:
      'Для тех, кто ценит изысканный стиль и индивидуальность, раздел «Украшения» предлагает богатый выбор украшений, которые подчеркнут неповторимую красоту и стиль.'
  },
  {
    name: 'Здоровье и красота',
    image: '/assets/images/landing/Health.png',
    background: '#F5F5E7',
    description:
      'В мире, где забота о себе стала настоятельной необходимостью, раздел «Здоровье и красота» предоставляет все необходимые ресурсы и товары для поддержания красоты, здоровья и благополучия.'
  },
  {
    name: 'Для питомцев',
    image: '/assets/images/landing/For-pets.png',
    background: '#F5F0E8',
    description:
      'Нашим пушистым и пернатым друзьям здесь тоже найдётся особое внимание! В разделе «Для питомцев» вы найдёте все необходимое для заботы, развлечения и комфорта любимых домашних животных.'
  }
];

const questionAnswer = [
  {
    question: 'Что такое THE MONO?',
    answer:
      'THE MONO — это онлайн площадка для оптовых продаж, которая позволяет байерам и ритейлерам делать оптовые закупки у брендов из России, Грузии и стран СНГ проще и дешевле.'
  },
  {
    question: 'Сколько ритейлеров на платформе?',
    answer:
      'У нас на платформе более 300 независимых брендов и более 1000 ритейлеров, число которых растет с каждым днем. Мы быстрорастущий стартап, который в ближайшее время станет крупнейшей В2В платформой в СНГ.'
  },
  {
    question:
      'Взимаются ли какие-либо авансовые лицензионные сборы или фиксированные сборы за участие на платформе?',
    answer:
      'Нет, мы не взимаем фиксированную плату за лицензию или подписку. Мы берем на себя оплату комиссий почти для всех способов оплаты. Ваш успех - это наш успех.'
  },
  {
    question: 'Какой размер комиссии?',
    answer:
      'У нас прозрачная комиссионная модель. Бренды платят комиссию 15% за каждый заказ, кроме первого (первый заказ от нового покупателя — 25%). При заказе от ритейлера, которого бренд пригласили на платформу, действует сниженная комиссия в размере 10%.'
  },
  {
    question: 'Можно ли покупать, не имея бизнеса?',
    answer: 'На сегодняшний день платформа THE MONO работает только с юридическими лицами'
  }
];

const IncreasingSales: FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);
  const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);

  return (
    <CommonGuestLayout form isOpening>
      <div className={s.header}>
        <p className={s.subHeader}>НАЧНИТЕ ПРОДАВАТЬ НА THE MONO</p>

        <h2>Ваш новый способ увеличить оптовые продажи</h2>

        <h4 className={s.registrationText}>
          Зарегистрируйтесь, чтобы получить доступ к тысячам новых ритейлеров.
        </h4>

        <RegistrationForm
          classNameForm={s.classNameForm}
          formFieldClassName={s.formFieldClassName}
        />

        <div className={s.link}>
          Уже зарегистрированы?
          <p className={s.sublink} onClick={() => setIsLoginModalVisible(true)}>
            Войти
          </p>
        </div>
      </div>

      <section className={s.wholesaleClients}>
        <div className={s.card}>
          <div className={s.headerCard}>
            <h2>Новые оптовые клиенты</h2>

            <p className={s.description}>
              Увеличьте продажи, демонстрируя ваши товары тысячам проверенных розничных продавцов
            </p>
          </div>

          <Image
            src="/assets/images/landing/New-wholesale-clients.png"
            width={587}
            height={418}
            alt="clients"
          />
        </div>

        <div className={s.card}>
          <Image
            src="/assets/images/landing/Reliability.png"
            width={587}
            height={418}
            alt="clients"
          />

          <div className={s.headerCard}>
            <h2>Надежность, скорость, гарантии</h2>

            <p className={s.description}>
              Мы вручную проверяем каждого нового пользователя, берём на себя обработку платежей
              и гарантируем своевременные выплаты
            </p>
          </div>
        </div>

        <div className={s.card}>
          <div className={s.headerCard}>
            <h2>Экономьте время и деньги</h2>

            <p className={s.description}>
              Управляйте заказами, скидками, запасами и другими процессами бизнеса
              из личного кабинета
            </p>
          </div>

          <Image src="/assets/images/landing/Saving.png" width={587} height={418} alt="clients" />
        </div>
      </section>

      <section className={s.noRestrictions}>
        <Title type="h2">Без ограничений на категории</Title>

        <div className={s.categories}>
          {categories.map((category) => (
            <div
              key={category.name}
              className={`${category === selectedCategory ? s.activeCategory : ''} ${s.category} `}
              onClick={() => setSelectedCategory(category)}
            >
              {category.name}
            </div>
          ))}
        </div>

        <div className={s.cardContainer}>
          {categories.map((category, index) => (
            <div
              key={category.name}
              className={`${s.cardCategory} ${
                category === selectedCategory ? s.visible : s.hidden
              }`}
              style={{ background: category.background, zIndex: categories.length - index }}
            >
              <Image src={category.image} width={464} height={368} alt="clients" />

              <div className={s.contentCard}>
                <h3 className={s.cardName}>{category.name}</h3>

                <p className={s.cardDescription}>{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={s.sliderSection}>
        <Title type="h2">Работайте с легкостью и удовольствием</Title>

        <Slider />
      </section>

      <section className={s.faqSection}>
        <Title type="h3" className={s.faqTitle}>
          Может быть полезно
        </Title>

        {questionAnswer.map(({ question, answer }, index) => (
          <div key={index} className={s.faqItems}>
            <FaqItem answer={answer} question={question} />
          </div>
        ))}
      </section>

      <section className={s.footer}>
        <div>
          <h1 className={s.footerTitle}>Готовы увеличить продажи вашего бренда?</h1>

          <Button preset="thirdly" onClick={() => setIsRegisterModalVisible(true)}>
            зарегистрироваться
          </Button>
        </div>
      </section>

      <LoginModal opened={isLoginModalVisible} onClose={() => setIsLoginModalVisible(false)} />

      <RegistrationModal
        userType={EUserType.brand}
        opened={isRegisterModalVisible}
        onClose={() => setIsRegisterModalVisible(false)}
      />
    </CommonGuestLayout>
  );
};

export default IncreasingSales;
