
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
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-2 border border-white/30 shadow-lg">
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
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
