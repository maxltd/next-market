import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable
} from '@tanstack/react-table';
import { FC, useState } from 'react';

import { ChevronLeftIcon } from '../../assets/icons/ChevronLeftIcon';
import { SetPaginationCountButton } from '../SetPaginationCountButton';

import s from './SimpleTable.module.scss';

interface IProps {
  data: any[];
  columns: any;
  classNameHeading?: string;
  classNameBodyItem?: string;
  itemsPerPage?: number;
}

export const SimpleTable: FC<IProps> = ({
  data,
  columns,
  classNameHeading,
  classNameBodyItem,
  itemsPerPage = 6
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

  return (
    <div>
      <table className={s.table}>
        <thead className={classNameHeading || ''}>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className={s.heading}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className={s.tableText}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table
            .getRowModel()
            .rows.slice(startIndex, endIndex)
            .map((row, id) => (
              <tr className={`${id % 2 === 0 ? s.tableBodyGray : ''} ${s.tableBody}`} key={id}>
                {row.getVisibleCells().map((cell) => (
                  <td className={`${classNameBodyItem || ''} ${s.tableBodyItem} `} key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>

      <div className={s.tableFooter}>
        {false && (
          <>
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
          </>
        )}
      </div>
    </div>
  );
};
