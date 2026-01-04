import React, { useState, useEffect } from "react";

export const Stopwatch =() => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let timer = null;

    if (isRunning && !isPaused) {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning, isPaused]);

  // Start from 0
  const handleStart = () => {
    setTime(0);
    setIsRunning(true);
    setIsPaused(false);
  };

  // Stop and reset
  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTime(0);
  };

  // Pause
  const handlePause = () => {
    setIsPaused(true);
  };

  // Resume
  const handleResume = () => {
    setIsPaused(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Stopwatch</h2>
      <h1>{time} seconds</h1>

      <button onClick={handleStart}>Start</button>
      <button onClick={handlePause} disabled={!isRunning || isPaused}>
        Pause
      </button>
      <button onClick={handleResume} disabled={!isPaused}>
        Resume
      </button>
      <button onClick={handleStop}>Stop</button>
    </div>
  );
}

export default Stopwatch;
