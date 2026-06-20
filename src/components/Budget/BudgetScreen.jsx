import { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Plus,
  Trash2,
} from 'lucide-react';
import SectionTitle from '../Common/SectionTitle.jsx';
import { formatDate, formatWon } from '../../utils/formatters.js';

const today = new Date().toISOString().slice(0, 10);

function BudgetScreen({ items, onAddItem, onDeleteItem }) {
  const [form, setForm] = useState({
    type: 'expense',
    label: '',
    category: '',
    amount: '',
    date: today,
  });

  const summary = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    return items.reduce(
      (acc, item) => {
        const itemDate = new Date(item.date);
        const isCurrentMonth =
          itemDate.getFullYear() === currentYear &&
          itemDate.getMonth() === currentMonth;

        if (item.type === 'income') {
          acc.totalIncome += item.amount;
          acc.balance += item.amount;
        } else {
          acc.totalExpense += item.amount;
          acc.balance -= item.amount;

          if (isCurrentMonth) {
            acc.monthlyExpense += item.amount;
          }
        }

        return acc;
      },
      {
        balance: 0,
        monthlyExpense: 0,
        totalIncome: 0,
        totalExpense: 0,
      },
    );
  }, [items]);

  const sortedItems = useMemo(
    () =>
      [...items].sort((a, b) => {
        if (a.date === b.date) return b.id - a.id;
        return new Date(b.date) - new Date(a.date);
      }),
    [items],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(form.amount);
    if (!form.label.trim() || !form.category.trim() || amount <= 0) {
      return;
    }

    // 수입과 지출은 양수로 저장하고, type으로 방향을 구분합니다.
    onAddItem({
      id: Date.now(),
      type: form.type,
      label: form.label.trim(),
      category: form.category.trim(),
      amount,
      date: form.date || today,
    });

    setForm((prevForm) => ({
      ...prevForm,
      label: '',
      category: '',
      amount: '',
      date: today,
    }));
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/10 bg-[#17182a] p-5 text-white">
        <p className="text-sm text-slate-300">총 잔액</p>
        <strong className="mt-2 block text-3xl font-black">
          {formatWon(summary.balance)}
        </strong>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <MoneySummary
            icon={ArrowDownLeft}
            label="이번 달 사용"
            value={summary.monthlyExpense}
            highlight
          />
          <MoneySummary
            icon={ArrowUpRight}
            label="총 수입"
            value={summary.totalIncome}
          />
        </div>
      </section>

      <section>
        <SectionTitle title="수입/지출 입력" />
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-3xl border border-white/10 bg-[#15172a] p-4"
        >
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-black/20 p-1">
            <TypeButton
              label="지출"
              value="expense"
              activeType={form.type}
              onChange={handleChange}
            />
            <TypeButton
              label="수입"
              value="income"
              activeType={form.type}
              onChange={handleChange}
            />
          </div>

          <input
            name="label"
            value={form.label}
            onChange={handleChange}
            className="h-12 w-full rounded-2xl border border-white/10 px-4 text-sm outline-none focus:border-brand-purple"
            placeholder="내역 이름"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              className="h-12 rounded-2xl border border-white/10 px-4 text-sm outline-none focus:border-brand-purple"
              placeholder="분류"
            />
            <input
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="h-12 rounded-2xl border border-white/10 px-4 text-sm outline-none focus:border-brand-purple"
              inputMode="numeric"
              min="1"
              type="number"
              placeholder="금액"
            />
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              name="date"
              value={form.date}
              onChange={handleChange}
              className="h-12 rounded-2xl border border-white/10 px-4 text-sm outline-none focus:border-brand-purple"
              type="date"
            />
            <button
              type="submit"
              aria-label="내역 추가"
              className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-purple text-white"
            >
              <Plus size={20} />
            </button>
          </div>
        </form>
      </section>

      <section>
        <SectionTitle title="내역" />
        <div className="space-y-3">
          {sortedItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/20 p-5 text-center text-sm font-semibold text-slate-400">
              아직 입력된 내역이 없습니다.
            </div>
          ) : (
            sortedItems.map((item) => (
              <BudgetItem
                key={item.id}
                item={item}
                onDelete={() => onDeleteItem(item.id)}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function TypeButton({ label, value, activeType, onChange }) {
  const isActive = activeType === value;

  return (
    <label
      className={`flex h-10 cursor-pointer items-center justify-center rounded-xl text-sm font-black transition ${
        isActive ? 'bg-brand-purple text-white shadow-sm' : 'text-slate-400'
      }`}
    >
      <input
        checked={isActive}
        className="sr-only"
        name="type"
        onChange={onChange}
        type="radio"
        value={value}
      />
      {label}
    </label>
  );
}

function MoneySummary({ icon: Icon, label, value, highlight = false }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3">
      <Icon className={highlight ? 'text-violet-200' : 'text-blue-200'} size={18} />
      <p className="mt-2 text-xs text-slate-300">{label}</p>
      <strong className="text-sm">{formatWon(value)}</strong>
    </div>
  );
}

function BudgetItem({ item, onDelete }) {
  const isIncome = item.type === 'income';

  return (
    <article className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#15172a] p-4">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
          <CalendarDays size={14} />
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </div>
        <h3 className="mt-2 truncate font-black">{item.label}</h3>
        <p className="mt-1 text-xs font-semibold text-slate-400">
          {item.category}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <strong
          className={`text-sm ${
            isIncome ? 'text-brand-blue' : 'text-brand-purple'
          }`}
        >
          {isIncome ? '+' : '-'}
          {formatWon(item.amount)}
        </strong>
        <button
          type="button"
          aria-label={`${item.label} 삭제`}
          onClick={onDelete}
          className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 transition hover:bg-white/10 active:scale-95"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}

export default BudgetScreen;
