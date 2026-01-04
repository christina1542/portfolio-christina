import React, { useState, useEffect } from 'react';

 export const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    let interval = null;

    // Logic for the timer interval
    if (isActive && isPaused === false) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    // Cleanup function to clear interval on unmount
    return () => clearInterval(interval);
  }, [isActive, isPaused]);

  // Handler Functions
  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
    setTime(0);
  };

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  const handleStop = () => {
    setIsActive(false);
    setTime(0);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Stopwatch</h1>
      <div style={{ fontSize: '48px', marginBottom: '20px' }}>
        {time}s
      </div>
      
      <div className="buttons">
        {!isActive && (
          <button onClick={handleStart}>Start</button>
        )}

        {isActive && (
          <>
            <button onClick={handlePauseResume}>
              {isPaused ? "Resume" : "Pause"}
            </button>
            <button onClick={handleStop} style={{ marginLeft: '10px' }}>
              Stop
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Stopwatch;