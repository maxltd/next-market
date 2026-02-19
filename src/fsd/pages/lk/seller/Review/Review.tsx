import { FC } from 'react';

import { CommonEmptyLayout } from '@/fsd/widgets/layouts/CommonEmptyLayout';
import { Avatar } from '@/fsd/shared/ui/Avatar';
import { Divider } from '@/fsd/shared/ui/Divider';
import { Rating } from '@/fsd/shared/ui/Rating';
import { Column, Table } from '@/fsd/shared/ui/Table';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { useCurrentAccount } from '@/fsd/shared/hooks/useCurrentAccount';
import { TextField } from '@/uix/components/inputs/TextField';
import { Button } from '@/uix/components/buttons/Button';

import s from './Review.module.scss';
import Image from 'next/image';

type Row = {
  image: string;
  title: string;
  amount: string;
  price: string;
}

const data = [
  {
    image: '/assets/images/stub.png',
    title: 'Духи №16 - Шафран и Амбра ',
    amount: '999999',
    price: '0,00',
  },
  {
    image: '/assets/images/stub.png',
    title: 'Духи №16 - Шафран и Амбра ',
    amount: '999999',
    price: '0,00',
  },
  {
    image: '/assets/images/stub.png',
    title: 'Духи №16 - Шафран и Амбра ',
    amount: '999999',
    price: '0,00',
  },
];

const columns: Column<Row>[] = [
  {
    title: 'Название',
    alignLeft: true,
    render: (image) => (
      <div className={s.row}>
        <Image
          src={image.image}
          width={40}
          height={40}
          alt="image"
        />

        <p>{image.title}</p>
      </div>
    ),
  },
  {
    title: 'Кол-во',
    render: (item) => <Text>{item.amount}</Text>,
  },
  {
    title: 'Цена, руб',
    render: (item) => <Text>{item.price}</Text>,
  },
];

export const Review: FC = () => {
  const { isAuthorized } = useCurrentAccount();

  if (!isAuthorized) {
    return (
      <CommonEmptyLayout centeredContent>
        <div className={s.notAuth}>Вы не можете оставить отзыв на этот заказ в данный момент, или у вас нет разрешений на это.</div>
      </CommonEmptyLayout>
    )
  }

  return (
    <CommonEmptyLayout>
      <div className={s.wrapper}>
        <div>
          <Avatar description="Отзыв" title="ГринЛаб и КО" />

          <Divider />

          <div>
            <p className={s.reviewText}>Пожалуйста, оцените качество вашего заказа ГринЛаб и КО, проставив звезды.</p>

            <Rating withoutNumbers size="md" />
          </div>

          <Divider />

          <div>
            <p className={s.textFieldDescription}>Поделитесь своим опытом покупки в данном магазине (макс. 1000 символов)</p>

            <TextField type="text" placeholder="Text" className={s.textField} />

            <p className={s.textFieldAttention}>Этот отзыв нельзя будет изменить</p>
          </div>

          <Button className={s.buttonSend} preset="thirdly">Отправить</Button>
        </div>

        <div>
          <p className={s.orderTitle}>Заказ OC547277</p>

          <Table columns={columns} records={data} border />
        </div>
      </div>
    </CommonEmptyLayout>
  );
};
