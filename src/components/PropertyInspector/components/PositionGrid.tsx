import React from 'react';
import { LabeledInput } from './LabeledInput';
import { StyledSelect } from './StyledSelect';

interface PositionGridProps {
  type: string;
  values: { l: string; t: string; r: string; b: string };
  zIndex: string;
  onTypeChange: (type: string) => void;
  onValueChange: (key: 'l' | 't' | 'r' | 'b' | 'zIndex', value: string) => void;
  typeOptions: { value: string; label: string }[];
}

export const PositionGrid: React.FC<PositionGridProps> = ({ 
  type, 
  values, 
  zIndex, 
  onTypeChange, 
  onValueChange,
  typeOptions 
}) => (
  <div className="space-y-2">
    <StyledSelect 
      value={type} 
      onChange={onTypeChange}
      options={typeOptions}
    />
    <div className="grid grid-cols-2 gap-2">
      <LabeledInput label="L" value={values.l} onChange={(v) => onValueChange('l', v)} />
      <LabeledInput label="T" value={values.t} onChange={(v) => onValueChange('t', v)} />
      <LabeledInput label="R" value={values.r} onChange={(v) => onValueChange('r', v)} />
      <LabeledInput label="B" value={values.b} onChange={(v) => onValueChange('b', v)} />
    </div>
    <LabeledInput label="Z" value={zIndex} onChange={(v) => onValueChange('zIndex', v)} />
  </div>
);
