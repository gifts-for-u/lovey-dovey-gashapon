import { useState } from 'react';
import { GoldenCapsuleConfig } from '../data/giftConfig';

interface GoldenApologyModalProps {
  config: GoldenCapsuleConfig;
  isForgiven: boolean;
  onAccept: () => void;
  onClose: () => void;
}

export function GoldenApologyModal({
  config,
  isForgiven,
  onAccept,
  onClose,
}: GoldenApologyModalProps) {
  const [declineCount, setDeclineCount] = useState(0);

  const declineText =
    config.declinePrompts[Math.min(declineCount, config.declinePrompts.length - 1)];

  const acceptScale = Math.min(1 + declineCount * 0.05, 1.18);
  const declineScale = Math.max(1 - declineCount * 0.08, 0.72);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        {isForgiven ? (
          <>
            <h2 className="modal-title">{config.forgivenTitle}</h2>
            <p className="modal-body">{config.forgivenMessage}</p>
            <button type="button" className="primary-cta" onClick={onClose}>
              Lihat Koleksi Lagi
            </button>
          </>
        ) : (
          <>
            <h2 className="modal-title">{config.title}</h2>
            <p className="modal-body">{config.letter}</p>
            <p
              style={{
                margin: '0 0 14px',
                fontWeight: 700,
                fontSize: '1.1rem',
                color: '#D94F70',
              }}
            >
              {config.question}
            </p>

            <div className="apology-actions">
              <button
                type="button"
                className="primary-cta"
                style={{ transform: `scale(${acceptScale})` }}
                onClick={onAccept}
              >
                {config.acceptLabel}
              </button>
              <button
                type="button"
                className="secondary-btn"
                style={{
                  transform: `scale(${declineScale})`,
                  opacity: declineCount >= config.declinePrompts.length ? 0.6 : 1,
                }}
                onClick={() => setDeclineCount((c) => c + 1)}
              >
                {declineText}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
