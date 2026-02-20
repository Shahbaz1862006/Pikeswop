export default function PillTabs({ tabs, activeTab, onChange }) {
  return (
    <div className="inline-flex rounded-md bg-pike-navy-light p-1 border border-pike-navy-border">
      {tabs.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`
            px-4 py-2 text-sm font-medium rounded-md transition-all
            ${activeTab === id
              ? 'bg-pike-green text-white shadow-pike-glow'
              : 'text-slate-400 hover:text-slate-200'
            }
          `}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
