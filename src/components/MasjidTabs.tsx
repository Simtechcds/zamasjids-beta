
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
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-1 sm:p-2 border border-white/30 shadow-lg w-full max-w-md sm:max-w-none sm:w-auto">
        <div className="flex space-x-1 sm:space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 sm:flex-none px-3 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-white text-slate-800 shadow-lg'
                  : 'text-slate-700 hover:bg-white/30 hover:text-slate-800'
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
