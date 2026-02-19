import { ArrowFilter } from '@/fsd/shared/ui/Filters/Sort/ArrowFilter';
import { Text } from '@/fsd/shared/ui/Typography/Text';
import { FC, useState } from 'react';
import s from './RedactButton.module.scss';

interface IProps {
  className?: string;
  isSort?: boolean;
  changeOrder?: boolean;
  onClickChangeOrder?: () => void;
}

export const RedactButton: FC<IProps> = ({
  className,
  onClickChangeOrder,
  changeOrder = false,
  isSort = false
}) => {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive((active) => !active);
  };

  return (
    <div onClick={handleClick} className={`${s.content} ${className}`}>
      <div className={s.button}>
        <button className={s.btn}>{!isSort ? 'редактировать' : '10 на странице'}</button>

        <div>
          <ArrowFilter className={s.icon} />
        </div>
      </div>

      {active && !isSort && !changeOrder && (
        <div className={s.dropdown}>
          <div className={`${s.item} ${s.active}`}>
            <Text>Опубликовать</Text>
          </div>

          <div className={`${s.item} ${s.active}`}>
            <Text>Дублировать</Text>
          </div>

          <div className={`${s.item} ${s.delete} ${s.active}`}>
            <Text>Удалить</Text>
          </div>
        </div>
      )}

      {active && changeOrder && (
        <div className={s.dropdown}>
          <div className={`${s.item} ${s.active}`} onClick={onClickChangeOrder}>
            <Text>Изменить товар</Text>
          </div>

          <div className={`${s.item} ${s.delete} ${s.active}`}>
            <Text>Удалить</Text>
          </div>
        </div>
      )}

      {active && isSort && (
        <div className={s.dropdown}>
          <div className={`${s.item} ${s.active}`}>
            <Text>10 на странице</Text>
          </div>

          <div className={`${s.item} ${s.active}`}>
            <Text>100 на странице</Text>
          </div>

          <div className={`${s.item}  ${s.active}`}>
            <Text>250 на странице</Text>
          </div>
        </div>
      )}
    </div>
  );
};
