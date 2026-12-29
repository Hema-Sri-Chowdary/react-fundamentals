
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  function increase() {
    setCount(count + step);
  }

  function decrease() {
    setCount(Math.max(0, count - step));
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="counter-box">
      <h2>Counter</h2>

      <h1 className="count">{count}</h1>

      <div className="button-group">
        <button onClick={decrease} disabled={count === 0}>
          Decrease
        </button>

        <button onClick={reset}>
          Reset
        </button>

        <button onClick={increase}>
          Increase
        </button>
      </div>

      <p>Select Step:</p>

      <button onClick={() => setStep(1)}>1</button>

      <button onClick={() => setStep(5)}>5</button>

      <p>Current Step: {step}</p>
    </div>
  );
}

export default Counter;
