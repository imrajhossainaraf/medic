import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Menu, Search, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Header = ({ setIsOpen }) => {
  const location = useLocation();
  
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Clinical Serenity';
    return path.charAt(1).toUpperCase() + path.slice(2);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background px-4 md:px-8">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          className="lg:hidden"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={20} />
        </Button>
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search medical supplies..." 
            className="h-9 w-64 lg:w-80 rounded-md bg-muted pl-9 text-sm focus-visible:ring-1 transition-all"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Bell size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <HelpCircle size={18} />
          </Button>
          
          <div className="h-8 w-8 ml-2 cursor-pointer overflow-hidden rounded-full ring-1 ring-border shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop" 
              alt="Doctor" 
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
