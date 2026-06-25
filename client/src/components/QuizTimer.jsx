import { useState, useEffect } from 'react';

function QuizTimer({ minutes, onTimeUp }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(interval);
  }, [secondsLeft, onTimeUp]);

  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;
  const isLow = secondsLeft <= 30;

  return (
    <div className={`font-mono text-2xl font-bold ${isLow ? 'text-red-600' : 'text-gray-800'}`}>
      {m}:{s.toString().padStart(2, '0')}
    </div>
  );
}

export default QuizTimer;