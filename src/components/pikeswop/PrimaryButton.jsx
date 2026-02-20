export default function PrimaryButton({ children, onClick, disabled = false, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_12px_rgba(136,191,64,0.4)] ${className}`}
      style={{
        height: 36,
        paddingLeft: 22,
        paddingRight: 22,
        borderRadius: 6,
        background: '#88BF40',
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 600,
      }}
    >
      {children}
    </button>
  );
}
