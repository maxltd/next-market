import { FC, Fragment, ReactNode, SVGProps, createElement } from 'react';

import { TLink } from '../../types/nextjs';

export type TBreadcrumbsSimpleItem = {
  label: string;
  href?: string;
};

// eslint-disable-next-line import/no-unused-modules
export type TBreadcrumbsSimpleItemElement = 'a' | 'span' | TLink;

// eslint-disable-next-line import/no-unused-modules
export type TBreadcrumbsSimpleProps = {
  className?: string;
  preset?: string;
  items: TBreadcrumbsSimpleItem[];
  itemElement?: TBreadcrumbsSimpleItemElement;
  lastItemElement?: TBreadcrumbsSimpleItemElement;
  separator?: ReactNode | FC<SVGProps<SVGSVGElement>>;
  capitalizeFirstLetter?: boolean;
};

export const presetsBreadcrumbsSimple: Record<string, Partial<TBreadcrumbsSimpleProps>> = {};

export const BreadcrumbsSimple: FC<TBreadcrumbsSimpleProps> = (props) => {
  const preset = (props.preset ? presetsBreadcrumbsSimple[props.preset] : null) || {};
  const itemsLen = props.items.length - 1;
  const itemElement = props.itemElement || preset.itemElement || 'a';
  const lastItemElement = props.lastItemElement || preset.lastItemElement || itemElement;
  const separator = props.separator || preset.separator || '/';
  const SeparatorCom =
    typeof separator === 'function' ? (separator as FC<SVGProps<SVGSVGElement>>) : null;

  return (
    <div
      className={
        'uix-breadcrumbs-simple' +
        (props.capitalizeFirstLetter || preset.capitalizeFirstLetter ? ' uix--capitalize' : '') +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '')
      }
    >
      {props.items.map((item, index) => {
        const isLast = index >= itemsLen;

        return (
          <Fragment key={index}>
            {createElement(
              isLast ? lastItemElement : itemElement,
              {
                className: 'uix-breadcrumbs-simple__item' + (isLast ? ' uix--last' : ''),
                // @ts-expect-error
                href: item.href
              },
              item.label
            )}

            {!isLast && (
              <span className="uix-breadcrumbs-simple__separator">
                {SeparatorCom ? <SeparatorCom /> : (separator as ReactNode)}
              </span>
            )}
          </Fragment>
        );
      })}
    </div>
  );
};
