import { FC, SVGProps } from 'react';

export const LoaderIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 24 25" fill="none" {...props}>
    <circle cx="12" cy="12.5" r="11" stroke="url(#paint0_angular_4522_109589)" strokeWidth="2" />

    <defs>
      <radialGradient
        id="paint0_angular_4522_109589"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(12 12.5) scale(12)"
      >
        <stop stopOpacity="0" />

        <stop offset="1" />
      </radialGradient>
    </defs>
  </svg>
);
