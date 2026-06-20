import { CalendarClock, NotebookText, UserRound, WalletCards } from 'lucide-react';

const navItems = [
  { id: 'profile', label: '마이', icon: UserRound },
  { id: 'budget', label: '가계부', icon: WalletCards },
  { id: 'routine', label: '루틴', icon: CalendarClock },
  { id: 'memo', label: '메모', icon: NotebookText },
];

function BottomNavigation({ activeTab, onTabChange }) {
  return (
    <nav className="border-t border-white/10 bg-[#0b0c18] px-3 py-2">
      <div className="grid grid-cols-4 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-xs font-semibold transition ${
                isActive
                  ? 'bg-brand-purple text-white'
                  : 'text-slate-400 hover:bg-white/5'
              } active:scale-95`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.6 : 2} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNavigation;
