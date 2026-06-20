function SectionTitle({ title, action }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-black text-slate-100">{title}</h2>
      {action}
    </div>
  );
}

export default SectionTitle;
