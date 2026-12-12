import { CapsuleItem } from '../data/giftConfig';

interface CapsuleModalProps {
  capsule: CapsuleItem;
  isReview?: boolean;
  onClose: () => void;
}

export function CapsuleModal({ capsule, isReview = false, onClose }: CapsuleModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{capsule.title}</h2>

        {capsule.type === 'voucher' ? (
          <div className="voucher-ticket">
            <p className="modal-body" style={{ marginBottom: 0 }}>
              {capsule.message}
            </p>
            {capsule.voucherCode && (
              <span className="voucher-code">KODE: {capsule.voucherCode}</span>
            )}
          </div>
        ) : (
          <p className="modal-body">{capsule.message}</p>
        )}

        <button type="button" className="primary-cta" onClick={onClose}>
          {isReview ? 'Tutup' : 'Simpan ke Koleksi'}
        </button>
      </div>
    </div>
  );
}
