import { FC, MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useSearchShowcasesQuery } from '@/fsd/entities/showcases/store/showcases-public-api';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { IOption, SelectUI } from '@/fsd/shared/ui/Filters/SelectUI';
import { Title } from '@/fsd/shared/ui/Typography/Title';
import { Button } from '@/uix/components/buttons';

import s from './SearchShowcaseModal.module.scss';

interface IProps {
  opened: boolean;
  onClose: () => void;
  onSuccess?: (showcaseId: string) => void;
}

export const SearchShowcaseModal: FC<IProps> = ({ opened, onClose, onSuccess }) => {
  const [searchValue, setSearchValue] = useState('');
  const [searchPayload, setSearchPayload] = useState({ search: '', v: 0 });
  const [selectedShowcase, setSelectedShowcase] = useState<IOption | null>(null);

  const { data: searchData, isFetching } = useSearchShowcasesQuery(searchPayload);

  const modalRef = useRef<HTMLDivElement | null>(null);

  const options = useMemo(
    () =>
      (searchData ? searchData.data : []).map((o) => ({ label: o.shop_name || o.id, value: o.id })),
    [searchData]
  );

  const handelModalverlayClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (modalRef.current === e.target) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchPayload({ search: searchValue, v: Date.now() });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchValue]);

  return (
    <div
      className={`${s.overlay} ${opened ? s.modalVisible : ''}`}
      onClick={handelModalverlayClick}
      ref={modalRef}
    >
      <section className={s.modal}>
        <div className={s.wrapper}>
          <Title className={s.header} type="h3">
            Кому вы хотите отправить сообщение?
          </Title>

          <CloseIcon onClick={onClose} className={s.icons} />
        </div>

        <SelectUI
          textLabel="Выберите бренд"
          classNameLabel={s.label}
          classNameControl={s.select}
          placeholder="Введите название бренда"
          options={options}
          isSearchable
          inputValue={searchValue}
          onInputChange={setSearchValue}
          isLoading={isFetching}
          noOptionsMessage="Брендов не найдено"
          loadingMessage="Загружаю бренды..."
          onChange={(id) => setSelectedShowcase(options.find((o) => o.value === id) || null)}
          value={selectedShowcase}
        />

        <div className={s.button}>
          <Button
            preset="thirdly"
            disabled={!selectedShowcase}
            onClick={() => {
              if (onSuccess && selectedShowcase) {
                onSuccess(selectedShowcase.value);
              }
            }}
          >
            Написать
          </Button>
        </div>
      </section>
    </div>
  );
};
