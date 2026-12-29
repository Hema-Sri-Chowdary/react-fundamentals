
import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="clock-box">
      <h1>{time.toLocaleTimeString()}</h1>
      <p>{time.toLocaleDateString()}</p>
      <small>Updates every second</small>
    </div>
  );
}

function DigitalClock() {
  const [showClock, setShowClock] = useState(true);

  return (
    <div className="digital-clock">
      <h2>Digital Clock</h2>

      {showClock && <Clock />}

      <button onClick={() => setShowClock(!showClock)}>
        {showClock ? "Hide Clock" : "Show Clock"}
      </button>
    </div>
  );
}

export default DigitalClock;
