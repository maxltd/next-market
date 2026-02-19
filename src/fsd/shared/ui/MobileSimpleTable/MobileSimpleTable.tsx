import { InputSearch } from '@/fsd/widgets/Header/components/InputSearch';
import { Button } from '@/uix/components/buttons';
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable
} from '@tanstack/react-table';
import { FC, useState } from 'react';
import { ChevronLeftIcon } from '../../assets/icons/ChevronLeftIcon';
import { SetPaginationCountButton } from '../SetPaginationCountButton';
import s from './MobileSimpleTable.module.scss';

/* eslint-disable */

interface IProps {
  data: any[];
  columns: any;
  classNameHeaderTable?: string;
  classWrapper?: string;
  classTable?: string;
  classTableText?: string;
  itemsPerPage?: number;
  filters?: boolean;
  inputplaceholder?: string;
  classNameTableBodyItem?: string;
  inputDisplay?: boolean;
}

interface HeaderAndCell {
  header: any;
  cell: any;
  headerContext: any;
  cellContext: any;
}

export const MobileSimpleTable: FC<IProps> = ({
  data,
  columns,
  classWrapper,
  classTable,
  itemsPerPage = 6,
  classTableText,
  classNameHeaderTable,
  classNameTableBodyItem,
  filters,
  inputplaceholder,
  inputDisplay
}) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  });

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const headerAndCellArray: HeaderAndCell[] = table
    .getHeaderGroups()
    .map((headerGroup) =>
      headerGroup.headers.map((header, subIndex) => {
        const cell = table
          .getRowModel()
          .rows.slice(startIndex, endIndex)
          .map((row) => row.getVisibleCells())[0][subIndex];

        return {
          header: header.column.columnDef.header,
          cell: cell.column.columnDef.cell,
          headerContext: header.getContext(),
          cellContext: cell.getContext()
        };
      })
    )
    .flat();

  const generatePages = () =>
    totalPages >= 1
      ? Array.from({ length: totalPages }, (_, index) => (
          <p
            key={index + 1}
            className={currentPage === index + 1 ? s.active : s.page}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </p>
        ))
      : null;

  const renderHeaderAndCells = () => (
    <>
      <div className={s.filter}>
        {inputDisplay && (
          <InputSearch
            classNamelabel={s.inputLabel}
            className={s.input}
            placeholder={inputplaceholder || 'Напишите что-нибудь'}
          />
        )}

        {filters && <Button className="uix-x-button-secondary">Фильтры и сортировка</Button>}
      </div>
      <div className={`${s.table} ${classTable}`}>
        {headerAndCellArray.map((headerAndCell, index) => (
          <div key={index} className={`${s.tableText} ${classTableText}`}>
            <div id="wrapp" className={`${s.wrapper} ${classWrapper}`}>
              <div className={`${s.headerTable} ${classNameHeaderTable}`}>
                {flexRender(headerAndCell.header, headerAndCell.headerContext)}
              </div>
              <div className={`${s.tableBodyItem} ${classNameTableBodyItem}`}>
                {flexRender(headerAndCell.cell, headerAndCell.cellContext)}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={s.tableFooter}>
        <div className={s.pagination}>
          <ChevronLeftIcon
            className={s.icon}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          />
          {generatePages()}
          <ChevronLeftIcon
            className={s.icon2}
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          />
        </div>
        <SetPaginationCountButton className={s.setPaginationCountButton} />
      </div>
    </>
  );

  return <div>{renderHeaderAndCells()}</div>;
};
