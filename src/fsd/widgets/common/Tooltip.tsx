import { FC } from 'react';

type TProps = {
  text: string;
};

export const Tooltip: FC<TProps> = ({}) => {
  return (
    <div className="widget-common-tooltip">
      <div className="widget-common-tooltip__inner">?</div>
    </div>
  );
};
