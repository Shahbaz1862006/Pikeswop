export default function InlineError({ message }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-xs text-pike-coral flex items-center gap-1">
      <span>❌</span>
      {message}
    </p>
  );
}
