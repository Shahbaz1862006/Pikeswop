export default function Card({ children, className = '', padding = true }) {
  return (
    <div
      className={`
        rounded-md border border-pike-navy-border bg-pike-navy-card
        ${padding ? 'p-4' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
