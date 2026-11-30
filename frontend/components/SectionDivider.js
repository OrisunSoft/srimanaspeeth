import React from 'react';
import { LotusIcon } from './Icons';

export default function SectionDivider({ color = "#D9A52E", className = "" }) {
  return (
    <div className={`title-separator ${className}`} style={{ margin: '14px auto 30px' }}>
      <div className="line" />
      <LotusIcon size={24} color={color} />
      <div className="line" />
    </div>
  );
}
