export default function SegmentedTabs({ tabs, activeTab, onChange }) {
  return (
    <div
      className="inline-flex rounded-md overflow-hidden"
      style={{
        height: 44,
        border: '2px solid #88BF40',
        borderRadius: 6,
        background: 'transparent',
      }}
    >
      {tabs.map(({ id, label }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className="transition-all"
            style={{
              height: 44,
              paddingLeft: 32,
              paddingRight: 32,
              background: isActive ? '#88BF40' : 'transparent',
              color: isActive ? '#FFFFFF' : '#C8CFDA',
              fontWeight: 600,
              fontSize: 14,
              border: 'none',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
