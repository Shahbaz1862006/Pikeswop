import { useSupport } from '../../context/SupportContext';

export default function SupportModal() {
  const { isOpen, closeSupport } = useSupport();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)' }}
      onClick={closeSupport}
    >
      <div
        className="max-w-sm w-full p-5 rounded-md border"
        style={{
          background: '#2F3850',
          borderColor: 'rgba(255,255,255,0.1)',
          borderRadius: 6,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-base font-semibold mb-2" style={{ color: '#E6EAF2' }}>
          Contact Support
        </h3>
        <p className="text-sm mb-4" style={{ color: '#AAB3C5' }}>
          For transaction verification issues, please contact our support team with your Reference ID and session details.
        </p>
        <div className="space-y-2 text-sm" style={{ color: '#AAB3C5' }}>
          <p>Email: support@pikeswop.com</p>
          <p>Include: Reference ID, amount, and approximate payment time.</p>
        </div>
        <button
          type="button"
          onClick={closeSupport}
          className="mt-4 w-full font-semibold text-sm rounded-md py-2.5"
          style={{ background: '#88BF40', color: '#171E31' }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
