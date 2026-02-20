export default function PrimaryButton({
  children,
  onClick,
  disabled = false,
  loading = false,
  className = '',
  fullWidth = false,
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        px-4 py-2.5 text-sm font-semibold rounded-md
        bg-pike-green text-white
        hover:bg-pike-green-hover hover:shadow-pike-glow
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-pike-green disabled:hover:shadow-none
        transition-all duration-150
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Processing...
        </>
      ) : (
        children
      )}
    </button>
  );
}
