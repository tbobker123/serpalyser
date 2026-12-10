import React from 'react';

const SpinningLoader = ({ size = 30, color = '#000000' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 50 50"
    xmlns="http://www.w3.org/2000/svg"
    stroke={color}
  >
    <circle
      cx="25"
      cy="25"
      r="20"
      fill="none"
      strokeWidth="5"
      strokeLinecap="round"
    >
      <animate
        attributeName="stroke-dashoffset"
        dur="1.5s"
        repeatCount="indefinite"
        from="0"
        to="502"
      />
      <animate
        attributeName="stroke-dasharray"
        dur="1.5s"
        repeatCount="indefinite"
        values="150.6 100.4;1 250;150.6 100.4"
      />
    </circle>
  </svg>
);

export default SpinningLoader;
