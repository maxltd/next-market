import Link from 'next/link';
import { FC } from 'react';

import s from './Invites.module.scss';

interface IProps {
  activeItem: 1 | 2;
  noTitle?: boolean;
}

export const Invites: FC<IProps> = ({ activeItem, noTitle }) => (
  <>
    <div className={s.invites}>
      <Link
        className={`${s.inviteLink} ${activeItem === 1 && s.active}`}
        href="/lk/brand/referrals/invite-system"
      >
        Пригласить через систему
      </Link>

      <Link
        className={`${s.inviteLink} ${activeItem === 2 && s.active}`}
        href="/lk/brand/referrals/link-form"
      >
        Пригласить по личной ссылке
      </Link>
    </div>

    {!!noTitle ? null : <h5 className={s.title}>Отправляйте приглашения по электронной почте</h5>}
  </>
);
