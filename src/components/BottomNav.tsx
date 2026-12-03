import React from 'react';
import { TabId } from '../types/mission';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  packAnomaliesCount: number;
  queuedCount: number;
}

const NAV_ITEMS: Array<{ id: TabId; label: string; icon: string }> = [
  { id: 'cockpit', label: 'Cockpit', icon: 'dashboard' },
  { id: 'paquetage', label: 'Paquetage', icon: 'checklist' },
  { id: 'protocoles', label: 'Protocoles', icon: 'biotech' },
  { id: 'starcmd', label: 'Star Cmd', icon: 'satellite_alt' },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <nav
      aria-label="Navigation principale"
      className="fixed bottom-0 left-0 right-0 z-30 max-w-md md:max-w-3xl lg:max-w-5xl mx-auto bg-light-surface-container-low/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="grid grid-cols-4">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[60px] flex flex-col items-center justify-center gap-1 border-t-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                isActive
                  ? 'text-light-primary dark:text-dark-primary border-light-primary dark:border-dark-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant border-transparent hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-2xl ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
