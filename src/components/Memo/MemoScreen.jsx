import { useState } from 'react';
import { Pencil, PencilLine, Plus, Save, Trash2, X } from 'lucide-react';
import SectionTitle from '../Common/SectionTitle.jsx';

function MemoScreen({ notes, onAddNote, onDeleteNote, onUpdateNote }) {
  const [form, setForm] = useState({ title: '', body: '' });
  const [editingId, setEditingId] = useState(null);
  const isEditing = editingId !== null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.body.trim()) return;

    if (isEditing) {
      // 수정 중인 메모는 같은 id를 유지한 채 제목과 내용을 갱신합니다.
      onUpdateNote(editingId, {
        title: form.title.trim(),
        body: form.body.trim(),
      });
    } else {
      // 새 메모는 최신 항목이 위에 오도록 App 상태에 추가합니다.
      onAddNote({
        id: Date.now(),
        title: form.title.trim(),
        body: form.body.trim(),
      });
    }

    setForm({ title: '', body: '' });
    setEditingId(null);
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setForm({ title: note.title, body: note.body });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ title: '', body: '' });
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/10 bg-[#17182a] p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-purple text-white">
            <PencilLine size={18} />
          </div>
          <div>
            <h2 className="font-black">
              {isEditing ? '메모 수정' : '빠른 메모'}
            </h2>
            <p className="text-xs font-semibold text-slate-400">
              {isEditing
                ? '내용을 고친 뒤 저장하면 기존 메모가 바뀝니다.'
                : '생각을 놓치기 전에 적어두세요.'}
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-2">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="h-12 w-full rounded-2xl border border-white/10 px-4 text-sm outline-none focus:border-brand-purple"
            placeholder="메모 제목"
          />
          <textarea
            name="body"
            value={form.body}
            onChange={handleChange}
            className="min-h-28 w-full resize-none rounded-2xl border border-white/10 p-4 text-sm outline-none focus:border-brand-purple"
            placeholder="오늘 기억하고 싶은 내용을 입력하세요."
          />
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-brand-purple text-sm font-black text-white transition active:scale-95"
            >
              {isEditing ? <Save size={18} /> : <Plus size={18} />}
              {isEditing ? '수정 저장' : '저장하기'}
            </button>
            {isEditing && (
              <button
                type="button"
                aria-label="수정 취소"
                onClick={handleCancelEdit}
                className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-slate-200 transition active:scale-95"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </form>
      </section>

      <section>
        <SectionTitle title="저장된 메모" />
        <div className="space-y-3">
          {notes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/20 p-5 text-center text-sm font-semibold text-slate-400">
              아직 저장된 메모가 없습니다.
            </div>
          ) : (
            notes.map((note) => (
              <article
                key={note.id}
                className={`rounded-2xl border p-4 ${
                  editingId === note.id
                    ? 'border-brand-purple bg-brand-purple/10'
                    : 'border-white/10 bg-[#15172a]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 flex-1 font-black">{note.title}</h3>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      aria-label={`${note.title} 수정`}
                      onClick={() => handleEdit(note)}
                      className="grid h-8 w-8 place-items-center rounded-xl text-slate-300 transition hover:bg-white/10 active:scale-95"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label={`${note.title} 삭제`}
                      onClick={() => onDeleteNote(note.id)}
                      className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 transition hover:bg-white/10 active:scale-95"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {note.body}
                </p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default MemoScreen;
