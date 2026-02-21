import React from 'react';

interface SliderControlProps {
  icon?: React.ReactNode;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit: string;
  valueLabel?: string;
  showGradient?: boolean;
  gradientColors?: string;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  icon,
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  valueLabel,
  showGradient = false,
  gradientColors
}) => (
  <div className="space-y-1">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1.5 text-muted-foreground">
        {icon}
        <span className="text-[10px] font-medium">{label}</span>
      </div>
      <span className="text-[10px] font-mono text-muted-foreground tabular-nums">
        {valueLabel ?? `${value}${unit}`}
      </span>
    </div>
    <input 
      type="range" 
      min={min} 
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className={`w-full h-1.5 rounded-full appearance-none cursor-pointer slider-thumb ${
        showGradient && gradientColors 
          ? '' 
          : 'bg-secondary'
      }`}
      style={showGradient && gradientColors ? { 
        background: gradientColors 
      } : undefined}
    />
  </div>
);
