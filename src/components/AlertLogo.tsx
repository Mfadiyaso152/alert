import React from 'react';

interface AlertLogoProps {
  height?: number;
  className?: string;
}

/**
 * Displays the exact official ALERT logo (/assets/aistudio/alert_46c5fdd0.png)
 * cropped cleanly around the wordmark bounding box (1005x190 inside the 2000x2000 canvas)
 * while preserving exact design, proportions, distressed serif texture, and #0A3B58 ink.
 */
export const AlertLogo: React.FC<AlertLogoProps> = ({
  height = 28,
  className = '',
}) => {
  const aspectRatio = 1005 / 190;
  const width = Math.round(height * aspectRatio);

  return (
    <span
      dir="ltr"
      className={`relative inline-block overflow-hidden select-none shrink-0 ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <img
        src="/assets/aistudio/alert_46c5fdd0.png"
        alt="ALERT"
        draggable={false}
        className="pointer-events-none absolute max-w-none mix-blend-multiply"
        style={{
          width: '199.005%',
          height: '1052.632%',
          left: '-49.254%',
          top: '-471.053%',
        }}
      />
    </span>
  );
};
