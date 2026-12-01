import React, { useEffect, useState } from 'react';

const spots = [
  { id: 'upper-left', label: 'Upper-left tooth surface', tool: 'brush', left: 36, top: 37 },
  { id: 'upper-right', label: 'Upper-right tooth surface', tool: 'brush', left: 64, top: 39 },
  { id: 'lower-center', label: 'Lower tooth surface', tool: 'brush', left: 50, top: 62 },
  { id: 'left-gap', label: 'Gap between Tilly and the left tooth', tool: 'floss', left: 22, top: 57 },
  { id: 'right-gap', label: 'Gap between Tilly and the right tooth', tool: 'floss', left: 78, top: 57 },
];

const pointsPerSpot = 5;
const toothShapePath = 'M200 44C164 13 83 27 57 81 27 143 68 231 111 253c31 16 47-37 70-37s39 53 70 37c43-22 84-110 54-172-26-54-107-68-143-37Z';

const toolTips = {
  brush: 'Use gentle little circles on tooth surfaces. A soft-bristled brush helps clean without scrubbing hard.',
  floss: 'Slide floss gently between teeth to clean the spaces a toothbrush cannot reach.',
};

function ToothDetective() {
  const [totalPoints, setTotalPoints] = useState(0);
  const [pointsLoaded, setPointsLoaded] = useState(false);
  const [storageMessage, setStorageMessage] = useState('');
  const [selectedTool, setSelectedTool] = useState('brush');
  const [cleanedSpots, setCleanedSpots] = useState([]);
  const [roundPoints, setRoundPoints] = useState(0);
  const [message, setMessage] = useState('Pick a tool and tap a matching sparkly spot to help Tilly shine!');

  useEffect(() => {
    try {
      const savedPoints = window.localStorage.getItem('toothDetectivePoints');
      if (savedPoints !== null) {
        const parsedPoints = Number(savedPoints);
        if (!Number.isSafeInteger(parsedPoints) || parsedPoints < 0) {
          setStorageMessage('Saved Smile Points could not be read. You can still play this round.');
        } else {
          setTotalPoints(parsedPoints);
        }
      }
    } catch {
      setStorageMessage('Points are available for this visit, but saved points could not be accessed.');
    } finally {
      setPointsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!pointsLoaded) {
      return;
    }

    try {
      window.localStorage.setItem('toothDetectivePoints', String(totalPoints));
    } catch {
      setStorageMessage('Points are available for this visit, but saved points could not be accessed.');
    }
  }, [pointsLoaded, totalPoints]);

  const roundComplete = cleanedSpots.length === spots.length;

  const cleanSpot = (spot) => {
    if (cleanedSpots.includes(spot.id)) {
      return;
    }

    if (spot.tool !== selectedTool) {
      setMessage(spot.tool === 'floss'
        ? 'That spot is between teeth. Choose floss to reach it!'
        : 'That spot is on a tooth surface. Choose the toothbrush for it!');
      return;
    }

    setCleanedSpots((cleaned) => [...cleaned, spot.id]);
    setRoundPoints((points) => points + pointsPerSpot);
    setTotalPoints((points) => points + pointsPerSpot);
    setMessage(cleanedSpots.length === spots.length - 1
      ? 'Tilly is sparkling! You cleaned every spot!'
      : 'Nice cleaning! Pick another sparkly spot.');
  };

  const startNewRound = () => {
    setCleanedSpots([]);
    setRoundPoints(0);
    setSelectedTool('brush');
    setMessage('Pick a tool and tap a matching sparkly spot to help Tilly shine!');
  };

  return (
    <section className="tooth-game-section" id="tooth-detective">
      <div className="container">
        <div className="tooth-game">
          <div className="tooth-game-heading">
            <div>
              <p className="eyebrow">A little learning, a little play</p>
              <h2>Help Tilly sparkle!</h2>
              <p className="tooth-game-intro">Choose the right tool, clean the spots, and earn Smile Points together.</p>
            </div>
            <div className="tooth-game-score" aria-label={`${totalPoints} Smile Points total`}>
              <span aria-hidden="true">✦</span>
              <strong>{totalPoints}</strong>
              <small>Smile Points</small>
            </div>
          </div>

          <div className="tooth-game-progress">
            <span>{roundComplete ? 'TILLY IS ALL CLEAN!' : `${cleanedSpots.length} OF ${spots.length} SPOTS CLEANED`}</span>
            <span>{roundPoints} points this round</span>
          </div>
          <div
            className="tooth-game-progress-track"
            role="progressbar"
            aria-label="Tooth cleaning progress"
            aria-valuemin="0"
            aria-valuemax={spots.length}
            aria-valuenow={cleanedSpots.length}
          >
            <span style={{ width: `${(cleanedSpots.length / spots.length) * 100}%` }} />
          </div>

          <div className="tooth-game-layout">
            <div className={`tooth-game-play-area ${roundComplete ? 'is-complete' : ''}`}>
              <div className="tooth-game-character" aria-label="Tilly, a smiling tooth between two neighboring teeth">
                <svg className="tooth-game-tooth" viewBox="0 0 400 320" role="img" aria-labelledby="tilly-title">
                  <title id="tilly-title">Tilly and her neighboring teeth, with flossable gaps between them</title>
                  <g transform="translate(0 10) scale(.31 .82)" aria-hidden="true">
                    <path className="tooth-game-neighbor" d={toothShapePath} />
                  </g>
                  <g transform="translate(285 10) scale(.31 .82)" aria-hidden="true">
                    <path className="tooth-game-neighbor" d={toothShapePath} />
                  </g>
                  <g transform="translate(78 0) scale(.62 .9)">
                    <path
                      className="tooth-game-tooth-shape"
                      d={toothShapePath}
                    />
                    <path className="tooth-game-tooth-shine" d="M92 87c13-23 35-36 56-37" />
                    <ellipse className="tooth-game-blush" cx="133" cy="145" rx="14" ry="8" />
                    <ellipse className="tooth-game-blush" cx="267" cy="145" rx="14" ry="8" />
                    <ellipse className="tooth-game-eye" cx="159" cy="126" rx="7" ry="10" />
                    <ellipse className="tooth-game-eye" cx="241" cy="126" rx="7" ry="10" />
                    <path className="tooth-game-smile" d="M169 153c17 23 45 23 62 0" />
                    <path className="tooth-game-arm" d="M57 165c-17 1-27 12-29 24m315-24c17 1 27 12 29 24" />
                    <path className="tooth-game-foot" d="M155 253v12m90-12v12" />
                  </g>
                </svg>
                {spots.map((spot) => {
                  const isCleaned = cleanedSpots.includes(spot.id);
                  const hasMatchingTool = selectedTool === spot.tool;
                  return (
                    <button
                      type="button"
                      key={spot.id}
                      className={`tooth-game-spot ${isCleaned ? 'is-cleaned' : ''} ${hasMatchingTool && !isCleaned ? 'is-match' : ''}`}
                      style={{ left: `${spot.left}%`, top: `${spot.top}%` }}
                      onClick={() => cleanSpot(spot)}
                      disabled={isCleaned || roundComplete}
                      aria-label={isCleaned
                        ? `${spot.label}, cleaned`
                        : `${spot.label}. Use ${spot.tool === 'brush' ? 'the toothbrush' : 'floss'} to clean`}
                    >
                      {isCleaned ? '✓' : '✦'}
                    </button>
                  );
                })}
                <span className="tooth-game-character-name">Tilly</span>
              </div>
              <p className="tooth-game-action" role="status" aria-live="polite">{message}</p>
            </div>

            <div className="tooth-game-controls">
              <p className="tooth-game-instruction">Pick your tool</p>
              <div className="tooth-game-tools" role="group" aria-label="Choose a cleaning tool">
                <button
                  type="button"
                  className={`tooth-game-tool ${selectedTool === 'brush' ? 'is-selected' : ''}`}
                  onClick={() => {
                    setSelectedTool('brush');
                    setMessage(toolTips.brush);
                  }}
                  aria-pressed={selectedTool === 'brush'}
                  disabled={roundComplete}
                >
                  <span className="tooth-game-tool-icon" aria-hidden="true">🪥</span>
                  <span>Toothbrush</span>
                </button>
                <button
                  type="button"
                  className={`tooth-game-tool ${selectedTool === 'floss' ? 'is-selected' : ''}`}
                  onClick={() => {
                    setSelectedTool('floss');
                    setMessage(toolTips.floss);
                  }}
                  aria-pressed={selectedTool === 'floss'}
                  disabled={roundComplete}
                >
                  <span className="tooth-game-tool-icon tooth-game-floss-icon" aria-hidden="true">〰</span>
                  <span>Floss</span>
                </button>
              </div>
              <p className="tooth-game-tip"><strong>Tooth tip</strong>{toolTips[selectedTool]}</p>
              {roundComplete && (
                <div className="tooth-game-result" aria-live="polite">
                  <span className="tooth-game-result-icon" aria-hidden="true">✦</span>
                  <h3>Sparkling smile!</h3>
                  <p>You earned <strong>{roundPoints} Smile Points</strong> by giving Tilly a clean.</p>
                  <button type="button" className="tooth-game-next" onClick={startNewRound}>Play again</button>
                </div>
              )}
            </div>
          </div>

          <p className="tooth-game-disclaimer">
            For learning and fun only—not a diagnosis or a substitute for advice from your dentist. Smile Points are saved in this browser and have no cash or redemption value.
          </p>
          {storageMessage && <p className="tooth-game-storage-message" role="status">{storageMessage}</p>}
        </div>
      </div>
    </section>
  );
}

export default ToothDetective;
