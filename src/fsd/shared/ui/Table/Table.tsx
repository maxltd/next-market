import clsx from 'clsx';

import { ITable } from './types';

import s from './Table.module.scss';

function Table<T>({
  className,
  columns,
  records,
  fixed,
  headerRowClassName,
  border = false,
  borderedBodyRow = false,
  withoutHeader = false,
  striped = false,
  footer,
}: ITable<T>) {
  return (
    <table className={clsx(s.table, className, fixed && s.fixed, border && s.tableBordered, striped && s.striped)}>
      {!withoutHeader && (
        <thead>
          <tr className={clsx(s.headerRow, headerRowClassName)}>
            {columns.map((item, index) => (
              <th
                className={clsx(s.headerCell, item.alignLeft && s.alignLeft,  item.alignRight && s.alignRight, item.headerCellClassName)}
                key={index}
              >
                {item.title}
              </th>
            ))}
          </tr>
        </thead>
      )}

      <tbody>
        {records.map((item, index) => (
          <tr key={index} className={clsx(s.bodyRow, borderedBodyRow && s.bordered)}>
            {columns.map((columnItem, columnsIndex) => (
              <td
                className={clsx(s.bodyCell, columnItem.alignLeft && s.alignLeft,  columnItem.alignRight && s.alignRight, columnItem.bodyCellClassName)}
                key={columnsIndex}
              >
                {columnItem.render(item)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>

      {footer && (
        <tfoot>
          {footer.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={s.footerRow}>
              {row.cells.map((cell, cellIndex) => (
                <td key={cellIndex} className={s.footerCell} {...cell.attributes}>{cell.content}</td>
              ))}
            </tr>
          ))}
        </tfoot>
      )}
    </table>
  )
}

export { Table };
