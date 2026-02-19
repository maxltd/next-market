import { FC, MouseEvent, useCallback, useMemo, useRef } from 'react';

import { ICategory } from '@/fsd/entities/categories/model/types';
import { useGetPublicCategoriesQuery } from '@/fsd/entities/categories/store/categories.api';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { Title } from '@/fsd/shared/ui/Typography/Title';

import s from './ImportModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
}

export const ImportModal: FC<IProps> = ({ opened, onClose }) => {
  const { data: categoriesData } = useGetPublicCategoriesQuery();

  const modalRef = useRef<HTMLDivElement | null>(null);

  const categoriesNodes = useMemo(() => {
    const categories = categoriesData ? categoriesData.data : [];
    const rootNode = categories.find((c) => !c.parent_id);

    if (rootNode) {
      const processor = (category: ICategory) => {
        const childs = categories.filter((c) => c.parent_id && c.parent_id === category.id);

        return childs.length ? (
          <ul>
            {childs.map((c) => (
              <li key={c.id}>
                {c.title[0].toUpperCase() + c.title.substring(1)}

                <span>{c.path}</span>

                {processor(c)}
              </li>
            ))}
          </ul>
        ) : null;
      };

      return processor(rootNode);
    }

    return null;
  }, [categoriesData]);

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  return (
    <div
      ref={modalRef}
      onClick={handelModalverlayClick}
      className={`${s.overlay} ${opened ? s.modalVisiable : ''}`}
    >
      <section className={s.container}>
        <div className={s.content}>
          <CloseIcon className={s.icon} onClick={onClose} />

          <Title className={s.title} type="h3Secondary">
            Категории
          </Title>

          {categoriesNodes}
        </div>
      </section>
    </div>
  );
};
