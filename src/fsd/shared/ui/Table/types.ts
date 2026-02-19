import { ReactNode } from 'react';

export type Column<T> = {
  title: string;
  alignLeft?: boolean;
  alignRight?: boolean;
  render: (item: T) => string | ReactNode;
  headerCellClassName?: string;
  bodyCellClassName?: string;
};

type TableFooterCell = {
  attributes: {
    colSpan?: number;
    rowSpan?: number;
  };
  content: string | number | ReactNode;
}

type TableFooterRow = {
  cells: TableFooterCell[];
}

type TableFooter = {
  rows: TableFooterRow[];
}

export interface ITable<T> {
  className?: string;
  columns: Column<T>[];
  records: T[];
  fixed?: boolean
  headerRowClassName?: string;
  border?: boolean;
  borderedBodyRow?: boolean;
  withoutHeader?: boolean;
  striped?: boolean;
  footer?: TableFooter;
}
