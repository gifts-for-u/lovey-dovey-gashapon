import { CapsuleItem } from '../data/giftConfig';

interface CollectionDrawerProps {
  allCapsules: CapsuleItem[];
  collectedIds: string[];
  onSelectCapsule: (capsule: CapsuleItem) => void;
  onClose: () => void;
}

export function CollectionDrawer({
  allCapsules,
  collectedIds,
  onSelectCapsule,
  onClose,
}: CollectionDrawerProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="category-tag">
            Koleksi Kapsul ({collectedIds.length}/{allCapsules.length})
          </span>
        </div>

        <h2 className="modal-title">Daftar Isi Kapsul</h2>

        <div className="collection-list">
          {allCapsules.map((item, idx) => {
            const unlocked = collectedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                className={`collection-item ${unlocked ? '' : 'locked'}`}
                onClick={() => unlocked && onSelectCapsule(item)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    className="capsule-swatch"
                    style={{
                      backgroundColor: unlocked ? item.capsuleColor : '#D6C7CB',
                      width: 12,
                      height: 12,
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                      {unlocked ? item.title : `Kapsul #${idx + 1}`}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#7A5C64' }}>
                      {unlocked ? `Kapsul #${idx + 1}` : 'Belum terbuka'}
                    </div>
                  </div>
                </div>
                {unlocked && (
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#D94F70' }}>
                    Buka
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button type="button" className="secondary-btn" onClick={onClose}>
          Kembali ke Mesin
        </button>
      </div>
    </div>
  );
}
