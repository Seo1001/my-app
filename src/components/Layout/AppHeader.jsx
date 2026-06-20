import { Bell, CheckCircle2, Plus } from 'lucide-react';

function AppHeader({
  title,
  subtitle,
  notificationOpen,
  onCreateWidget,
  onToggleNotification,
}) {
  return (
    <header className="relative border-b border-white/10 bg-[#0b0c18] px-5 pb-5 pt-6 text-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-violet-200">
            Meoreo
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-normal">{title}</h1>
          <p className="mt-1 text-sm text-slate-300">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="알림 보기"
            onClick={onToggleNotification}
            className={`grid h-10 w-10 place-items-center rounded-full text-white transition active:scale-95 ${
              notificationOpen ? 'bg-brand-blue' : 'bg-white/10'
            }`}
          >
            <Bell size={18} />
          </button>
          <button
            type="button"
            aria-label="위젯 생성"
            onClick={onCreateWidget}
            className="grid h-10 w-10 place-items-center rounded-full bg-brand-purple text-white transition active:scale-95"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
      {notificationOpen && (
        <div className="absolute left-5 right-5 top-[96px] z-20 rounded-2xl border border-white/10 bg-[#17182a] p-4 text-slate-100 shadow-soft">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 text-brand-purple" size={20} />
            <div>
              <p className="text-sm font-black">오늘도 기록이 이어지고 있어요.</p>
              <p className="mt-1 text-xs font-semibold text-slate-400">
                가계부, 루틴, 메모 버튼이 모두 실제 데이터와 연결되었습니다.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default AppHeader;
