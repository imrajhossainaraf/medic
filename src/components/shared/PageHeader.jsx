import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

const PageHeader = ({ title, description, btnText, onBtnClick, icon: Icon = Plus }) => {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{title}</h1>
        {description && <p className="text-slate-500 mt-1">{description}</p>}
      </div>
      {btnText && (
        <Button onClick={onBtnClick} className="gap-2 shadow-sm">
          <Icon size={18} />
          {btnText}
        </Button>
      )}
    </div>
  );
};

export default PageHeader;
