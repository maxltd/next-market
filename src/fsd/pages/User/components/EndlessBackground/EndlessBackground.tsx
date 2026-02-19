import { FC, useCallback, useState } from 'react';
import { toast } from 'react-toastify';

import { useCreateReferralFastInvitationMutation } from '@/fsd/entities/referrals/store';
import { extractSyntheticErrorFromApi } from '@/fsd/shared/helpers/errors';
import { Input } from '@/fsd/shared/ui/Input';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './EndlessBackground.module.scss';

export const EndlessBackground: FC = () => {
  const [createReferralFastInvitation] = useCreateReferralFastInvitationMutation();

  const [email, setEmail] = useState('');

  const handleSubmit = useCallback(async () => {
    try {
      const response = await createReferralFastInvitation({ email }).unwrap();

      if (response.success) {
        toast.success(
          'Спасибо! Мы свяжемся с приглашенным Вами брендом и предоставим Вам скидку на заказ!'
        );

        setEmail('');
      }
    } catch (e) {
      const errors = extractSyntheticErrorFromApi(e);

      toast.error(errors?.details?.email || 'Ошибка отправки');

      console.error(e);
    }
  }, [createReferralFastInvitation, email]);

  return (
    <div className={s.empty}>
      <div className={s.footer}>
        <div className={s.row}>
          <div className={s.item}>
            <Title type="h2" className={s.text}>
              Приглашайте любимые бренды и получайте скидку до 5000 рублей на заказ нового бренда.
            </Title>

            <div className={s.form}>
              <Input placeholder="Email приглашаемого бренда" value={email} onChange={setEmail} />

              <Button preset="thirdly" onClick={handleSubmit}>
                Отправить
              </Button>
            </div>
          </div>

          <div className={s.item}>
            <p className={s.itemText}>
              А вы знали, что кроме выгодных условий закупок, низких цен, бесплатной доставки и
              гибких условий оплаты на THE MONO, вы можете заработать до 5000 рублей за каждый
              приглашенный бренд?
            </p>

            <p className={s.itemText}>
              Знаете бренд, который мог бы присоединиться к THE MONO? Просто введите его email,
              остальное мы сделаем за вас.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
