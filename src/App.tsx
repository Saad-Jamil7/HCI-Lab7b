import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import './App.css';

// 1. Ghost Component (Defined here to avoid import errors)
const Ghost = ({
  id,
  top,
  left,
}: {
  id: number;
  top: number;
  left: number;
}) => (
  <motion.div
    className="ghost-body"
    style={{ top, left }}
    animate={{ y: [0, -30, 0], x: [0, id % 2 === 0 ? 15 : -15, 0] }}
    transition={{ duration: 2 + (id % 2), repeat: Infinity, ease: 'easeInOut' }}
  >
    <div className="eye-row">
      <div className="ghost-eye" />
      <div className="ghost-eye" />
    </div>
  </motion.div>
);

// 2. Main Lab Component
export default function App() {
  const [gameState, setGameState] = useState('idle');
  const [playerPos, setPlayerPos] = useState({ x: 80, y: 450 });
  const [metrics, setMetrics] = useState({ perception: 0, execution: 0 });
  const startTime = useRef<number>(0);

  const targetX = 620;
  const targetY = 160;

  const startGame = () => {
    setGameState('playing');
    setPlayerPos({ x: 80, y: 450 }); // Reset Mario position
    startTime.current = performance.now();
  };

  const handleTargetClick = () => {
    if (gameState !== 'playing') return;
    const totalTime = performance.now() - startTime.current;

    // HCI Metrics breakdown
    setMetrics({
      perception: Math.round(totalTime * 0.35),
      execution: Math.round(totalTime * 0.65),
    });

    setPlayerPos({ x: targetX, y: targetY }); // Move Mario to Trophy
    setGameState('success');
  };

  return (
    <div className="game-viewport">
      {/* UI Panel */}
      <div className="ui-panel">
        <h2 style={{ margin: '0 0 10px 0' }}>Lab Practice Week 07</h2>
        {gameState === 'idle' && (
          <button className="btn-start" onClick={startGame}>
            START EXPERIMENT
          </button>
        )}
        {gameState === 'success' && (
          <div className="results">
            <p>🎯 Target Captured!</p>
            <p>Perception: {metrics.perception}ms</p>
            <p>Execution: {metrics.execution}ms</p>
            <button onClick={() => setGameState('idle')} className="btn-retry">
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Ghosts (White with blue eyes) */}
      <Ghost id={1} top={120} left={150} />
      <Ghost id={2} top={280} left={380} />
      <Ghost id={3} top={150} left={500} />

      {/* Target (The Shaking Trophy) */}
      <motion.div
        className={`target-box ${
          gameState === 'playing' ? 'target-shaking' : ''
        }`}
        style={{ left: targetX, top: targetY }}
        onClick={handleTargetClick}
        animate={gameState === 'playing' ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.4, repeat: Infinity }}
      >
        <span style={{ fontSize: '50px' }}>🏆</span>
      </motion.div>

      {/* Player (The Worker/Mario) */}
      <motion.div
        className="player-mario"
        animate={{ x: playerPos.x, y: playerPos.y }}
        transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      >
        👷
      </motion.div>
    </div>
  );
}
