import { FC, SVGProps } from 'react';

export const SaveItemIcon: FC<SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      height="1em"
      viewBox="0 0 24 25"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M21 12.4766C21 7.506 16.9706 3.47656 12 3.47656C7.02944 3.47656 3 7.506 3 12.4766C3 17.4471 7.02944 21.4766 12 21.4766C16.9706 21.4766 21 17.4471 21 12.4766Z"
        stroke="#ECECEC"
        strokeWidth="3.6"
        strokeDasharray="60 60"
      />

      <path
        d="M21 12.4766C21 7.506 16.9706 3.47656 12 3.47656C7.02944 3.47656 3 7.506 3 12.4766C3 17.4471 7.02944 21.4766 12 21.4766C16.9706 21.4766 21 17.4471 21 12.4766Z"
        stroke="#5EA789"
        strokeWidth="3.6"
        strokeDasharray="60 60"
      />
    </svg>
  );
};
