import React, { useState } from "react";
import { runSimulation } from "../services/api";

export default function Simulation() {
  const [drivers, setDrivers] = useState(1);
  const [startTime, setStartTime] = useState("");
  const [maxHours, setMaxHours] = useState(8);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await runSimulation({ drivers, startTime, maxHours });
      setResult(res);
    } catch (err: any) {
      setError(err.message || "Simulation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Simulation</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
        <label>
          Number of Drivers:
          <input
            type="number"
            min={1}
            value={drivers}
            onChange={e => setDrivers(Number(e.target.value))}
            required
          />
        </label>
        <br />
        <label>
          Start Time:
          <input
            type="time"
            value={startTime}
            onChange={e => setStartTime(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Max Hours/Day:
          <input
            type="number"
            min={1}
            max={24}
            value={maxHours}
            onChange={e => setMaxHours(Number(e.target.value))}
            required
          />
        </label>
        <br />
        <button type="submit" disabled={loading}>
          {loading ? "Running..." : "Run Simulation"}
        </button>
      </form>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {result && (
        <div style={{ marginTop: 20 }}>
          <h2>Simulation Results</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
