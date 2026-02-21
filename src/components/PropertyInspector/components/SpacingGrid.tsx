import React from 'react';
import { LabeledInput } from './LabeledInput';

interface SpacingGridProps {
  values: { l: string; t: string; r: string; b: string };
  onChange: (key: 'l' | 't' | 'r' | 'b', value: string) => void;
}

export const SpacingGrid: React.FC<SpacingGridProps> = ({ values, onChange }) => (
  <div className="grid grid-cols-2 gap-2">
    <LabeledInput label="L" value={values.l} onChange={(v) => onChange('l', v)} />
    <LabeledInput label="T" value={values.t} onChange={(v) => onChange('t', v)} />
    <LabeledInput label="R" value={values.r} onChange={(v) => onChange('r', v)} />
    <LabeledInput label="B" value={values.b} onChange={(v) => onChange('b', v)} />
  </div>
);
