
interface MasjidTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const MasjidTabs = ({ activeTab, onTabChange }: MasjidTabsProps) => {
  const tabs = [
    { id: 'MASJIDS', label: 'MASJIDS' },
    { id: 'FILTER', label: 'FILTER' },
    { id: 'PREFERRED', label: 'PREFERRED' }
  ];

  return (
    <div className="flex justify-center">
      <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl p-2 border border-white shadow-xl w-full max-w-md sm:max-w-none sm:w-auto overflow-hidden">
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 sm:flex-none px-3 sm:px-6 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-slate-600/80 text-white shadow-lg border border-white/30'
                  : 'text-slate-300 hover:bg-slate-600/60 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
