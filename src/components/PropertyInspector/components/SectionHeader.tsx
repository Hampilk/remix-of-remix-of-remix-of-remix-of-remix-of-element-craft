import React from 'react';

interface SectionHeaderProps {
  icon?: React.ReactNode;
  title: string;
  badge?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ icon, title, badge }) => (
  <div className="flex items-center gap-1.5">
    {icon}
    <span>{title}</span>
    {badge}
  </div>
);
