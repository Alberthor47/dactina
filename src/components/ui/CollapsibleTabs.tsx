'use client';

import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface TabItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface CollapsibleTabsProps {
  items: TabItem[];
  allowMultiple?: boolean;
  className?: string;
}

export default function CollapsibleTabs({ 
  items, 
  allowMultiple = false, 
  className = '' 
}: CollapsibleTabsProps) {
  const [openTabs, setOpenTabs] = useState<Set<string>>(new Set());

  const toggleTab = (id: string) => {
    const newOpenTabs = new Set(openTabs);
    
    if (newOpenTabs.has(id)) {
      newOpenTabs.delete(id);
    } else {
      if (!allowMultiple) {
        newOpenTabs.clear();
      }
      newOpenTabs.add(id);
    }
    
    setOpenTabs(newOpenTabs);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item) => {
        const isOpen = openTabs.has(item.id);
        
        return (
          <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleTab(item.id)}
              className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex justify-between items-center"
            >
              <span className="font-medium text-gray-900">{item.title}</span>
              <ChevronDownIcon 
                className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            
            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 py-4 bg-white text-gray-700">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
