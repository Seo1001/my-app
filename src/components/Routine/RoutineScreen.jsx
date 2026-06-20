import { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import SectionTitle from '../Common/SectionTitle.jsx';

function RoutineScreen({ routines, onAddRoutine, onDeleteRoutine, onToggleRoutine }) {
  const [form, setForm] = useState({ time: '09:00', title: '' });
  const doneCount = routines.filter((routine) => routine.done).length;
  const progress = routines.length ? (doneCount / routines.length) * 100 : 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim()) return;

    // 루틴은 사용자가 입력한 시간 순서대로 볼 수 있도록 저장합니다.
    onAddRoutine({
      id: Date.now(),
      time: form.time,
      title: form.title.trim(),
      done: false,
    });
    setForm((prevForm) => ({ ...prevForm, title: '' }));
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/10 bg-[#17182a] p-5">
        <p className="text-sm font-bold text-brand-purple">오늘의 루틴</p>
        <strong className="mt-2 block text-3xl font-black">
          {doneCount}/{routines.length} 완료
        </strong>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-black/30">
          <div
            className="h-full rounded-full bg-brand-purple transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <section>
        <SectionTitle title="루틴 추가" />
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-[96px_1fr_auto] gap-2 rounded-3xl border border-white/10 bg-[#15172a] p-3"
        >
          <input
            name="time"
            value={form.time}
            onChange={handleChange}
            className="h-12 rounded-2xl border border-white/10 px-3 text-sm font-bold outline-none focus:border-brand-purple"
            type="time"
          />
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="h-12 min-w-0 rounded-2xl border border-white/10 px-4 text-sm outline-none focus:border-brand-purple"
            placeholder="루틴 이름"
          />
          <button
            type="submit"
            aria-label="루틴 추가"
            className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-purple text-white transition active:scale-95"
          >
            <Plus size={20} />
          </button>
        </form>
      </section>

      <section>
        <SectionTitle title="시간표" />
        <div className="space-y-3">
          {[...routines]
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((routine) => (
              <article
                key={routine.id}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#15172a] p-3"
              >
                <button
                  type="button"
                  aria-label={`${routine.title} 완료 상태 변경`}
                  onClick={() => onToggleRoutine(routine.id)}
                  className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-violet-300 transition active:scale-95"
                >
                  {routine.done ? (
                    <CheckCircle2 size={22} />
                  ) : (
                    <Circle size={22} />
                  )}
                </button>
                <time className="w-14 text-sm font-black text-brand-blue">
                  {routine.time}
                </time>
                <div className="min-w-0 flex-1">
                  <h3
                    className={`truncate font-black ${
                      routine.done ? 'text-slate-500 line-through' : 'text-slate-100'
                    }`}
                  >
                    {routine.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-400">
                    {routine.done ? '완료됨' : '예정됨'}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`${routine.title} 삭제`}
                  onClick={() => onDeleteRoutine(routine.id)}
                  className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-white/10 active:scale-95"
                >
                  <Trash2 size={17} />
                </button>
              </article>
            ))}
        </div>
      </section>
    </div>
  );
}

export default RoutineScreen;
