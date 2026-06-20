import { MapPin, Sparkles } from 'lucide-react';
import SectionTitle from '../Common/SectionTitle.jsx';
import WidgetBoard from '../Widgets/WidgetBoard.jsx';

function ProfileScreen({ profile, widgets, onRemoveWidget }) {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/10 bg-[#17182a] p-5">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-purple text-2xl font-black text-white">
            {profile.name.slice(0, 1)}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-2xl font-black">{profile.name}</h2>
            <p className="text-sm font-semibold text-brand-purple">
              {profile.role}
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-300">{profile.bio}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-slate-200">
            <MapPin size={14} />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-slate-200">
            <Sparkles size={14} />
            {profile.mood}
          </span>
        </div>
      </section>

      <WidgetBoard widgets={widgets} onRemoveWidget={onRemoveWidget} />

      <section>
        <SectionTitle title="나에 대한 정보" />
        <div className="space-y-3 rounded-3xl border border-white/10 bg-[#15172a] p-4">
          <InfoRow label="선호 색상" value="보라색, 파란색, 검정색" />
          <InfoRow label="관리 목표" value="돈과 시간을 한 번에 보기" />
          <InfoRow label="오늘 상태" value="차분하게 실행하기" />
        </div>
      </section>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="font-semibold text-slate-400">{label}</span>
      <span className="text-right font-bold text-slate-100">{value}</span>
    </div>
  );
}

export default ProfileScreen;
