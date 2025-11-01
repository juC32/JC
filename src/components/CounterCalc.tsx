import { useState } from "react";

export const CounterCalc = () => {
  const [result, setResult] = useState(0);

  return (
    <div>
      <p>Resultado: {result}</p>
      <button onClick={() => setResult(result + 5)}>Sumar 5</button>
      <button onClick={() => setResult(result - 3)} style={{ marginLeft: "10px" }}>
        Restar 3
      </button>
    </div>
  );
};
