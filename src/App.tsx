import { useState } from 'react';
import confetti from 'canvas-confetti';
import { CapsuleItem, giftConfig } from './data/giftConfig';
import { soundEngine } from './utils/soundEngine';
import { GachaScene } from './components/GachaScene';
import { GachaPhase } from './components/GachaMachine';
import { CapsuleModal } from './components/CapsuleModal';
import { GoldenApologyModal } from './components/GoldenApologyModal';
import { CollectionDrawer } from './components/CollectionDrawer';

function AudioIcon({ muted }: { muted: boolean }) {
  return muted ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

export function App() {
  const [phase, setPhase] = useState<GachaPhase>('idle');
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [activeCapsule, setActiveCapsule] = useState<CapsuleItem | null>(null);
  const [reviewCapsule, setReviewCapsule] = useState<CapsuleItem | null>(null);
  const [showCollection, setShowCollection] = useState(false);
  const [showGoldenModal, setShowGoldenModal] = useState(false);
  const [isForgiven, setIsForgiven] = useState(false);
  const [muted, setMuted] = useState(false);

  const totalCapsules = giftConfig.capsules.length;
  const allCollected = collectedIds.length >= totalCapsules;

  const handleToggleAudio = () => {
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  };

  const handlePullGacha = () => {
    if (phase !== 'idle') return;
    soundEngine.init();

    if (allCollected) {
      soundEngine.playCrank();
      setPhase('cranking');
      window.setTimeout(() => {
        soundEngine.playDrop();
        setPhase('dropping');
      }, 1050);
      window.setTimeout(() => {
        soundEngine.playPop();
        setPhase('revealed');
        setShowGoldenModal(true);
      }, 1650);
      return;
    }

    const remaining = giftConfig.capsules.filter((c) => !collectedIds.includes(c.id));
    const nextCapsule = remaining[0];
    if (!nextCapsule) return;

    setActiveCapsule(nextCapsule);
    soundEngine.playCrank();
    setPhase('cranking');

    window.setTimeout(() => {
      soundEngine.playDrop();
      setPhase('dropping');
    }, 1050);

    window.setTimeout(() => {
      soundEngine.playPop();
      setPhase('revealed');
      setCollectedIds((prev) => (prev.includes(nextCapsule.id) ? prev : [...prev, nextCapsule.id]));
    }, 1650);
  };

  const handleCloseCapsuleModal = () => {
    setActiveCapsule(null);
    setPhase('idle');
  };

  const handleAcceptApology = () => {
    setIsForgiven(true);
    setPhase('forgiven');
    soundEngine.playCelebration();
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#D94F70', '#F5C6CE', '#E5A93B', '#BFE3D0', '#D8C8F2'],
    });
  };

  const handleCloseGoldenModal = () => {
    setShowGoldenModal(false);
    setPhase('idle');
  };

  const activeColor = allCollected
    ? '#E5A93B'
    : activeCapsule?.capsuleColor ?? '#F7B2BD';

  const ctaLabel =
    phase === 'cranking'
      ? 'Memutar tuas...'
      : phase === 'dropping'
        ? 'Kapsul keluar...'
        : allCollected
          ? isForgiven
            ? 'Buka Surat Lagi'
            : 'Buka Kapsul Emas'
          : `Putar Gacha (${collectedIds.length}/${totalCapsules})`;

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand-heading">
          <h1 className="brand-title">{giftConfig.appTitle}</h1>
          <p className="brand-subtitle">Untuk {giftConfig.recipientName}</p>
        </div>

        <div className="top-actions">
          <button
            type="button"
            className="progress-pill"
            data-ready={allCollected}
            onClick={() => setShowCollection(true)}
            aria-label="Lihat koleksi kapsul"
          >
            <span>{collectedIds.length}/{totalCapsules}</span>
            <span>{allCollected ? 'Siap' : 'Kapsul'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={handleToggleAudio}
            aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
          >
            <AudioIcon muted={muted} />
          </button>
        </div>
      </header>

      <main className="stage-3d">
        <GachaScene
          phase={phase}
          activeColor={activeColor}
          isGoldenReady={allCollected}
        />
      </main>

      <footer className="bottom-dock">
        <p className="stage-hint">{giftConfig.introHint}</p>
        <button
          type="button"
          className={`primary-cta ${allCollected && !isForgiven ? 'golden' : ''}`}
          disabled={phase === 'cranking' || phase === 'dropping'}
          onClick={
            isForgiven
              ? () => setShowGoldenModal(true)
              : handlePullGacha
          }
        >
          {ctaLabel}
        </button>
      </footer>

      {phase === 'revealed' && activeCapsule && (
        <CapsuleModal capsule={activeCapsule} onClose={handleCloseCapsuleModal} />
      )}

      {reviewCapsule && (
        <CapsuleModal
          capsule={reviewCapsule}
          isReview
          onClose={() => setReviewCapsule(null)}
        />
      )}

      {showGoldenModal && (
        <GoldenApologyModal
          config={giftConfig.goldenCapsule}
          isForgiven={isForgiven}
          onAccept={handleAcceptApology}
          onClose={handleCloseGoldenModal}
        />
      )}

      {showCollection && (
        <CollectionDrawer
          allCapsules={giftConfig.capsules}
          collectedIds={collectedIds}
          onSelectCapsule={(cap) => {
            setShowCollection(false);
            setReviewCapsule(cap);
          }}
          onClose={() => setShowCollection(false)}
        />
      )}
    </div>
  );
}

export default App;
