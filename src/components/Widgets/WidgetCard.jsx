import { X } from 'lucide-react';

const toneClass = {
  purple: 'bg-brand-purple text-white',
  blue: 'bg-brand-blue text-white',
  black: 'bg-[#23263d] text-white',
};

function WidgetCard({ title, value, tone = 'purple', onRemove }) {
  return (
    <article className={`relative rounded-2xl p-4 ${toneClass[tone]}`}>
      {onRemove && (
        <button
          type="button"
          aria-label={`${title} 삭제`}
          onClick={onRemove}
          className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/15 text-white transition active:scale-95"
        >
          <X size={15} />
        </button>
      )}
      <p className="pr-8 text-xs font-semibold opacity-80">{title}</p>
      <strong className="mt-2 block text-xl font-black">{value}</strong>
    </article>
  );
}

export default WidgetCard;
