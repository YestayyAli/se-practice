import { useState } from 'react';
import { availabilityReason, checkAvailability } from './booking';
import { explainAvailability, mockAdapter, type ExplainInput } from './explain';

// Starter for students with no Week 06 project. The availability decision lives INSIDE this
// component on purpose: Task 1 of Practice #07 is to extract it into src/booking.ts as
// canBook({ start, end, now, blocked, bookings }) without changing what the page does.

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [explanationError, setExplanationError] = useState('');

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    const decision = checkAvailability({ start, end, now, endOfDay, blocked, bookings: room.bookings });
    setError(decision.error);
    setResult(decision.result);
    setExplanation('');
    setExplanationError('');
  }

  async function explain() {
    setExplanationError('');
    if (result === null) {
      setExplanationError('Check a valid availability request before explaining it.');
      setExplanation('');
      return;
    }

    const toMinutes = (value: string) => {
      const [hours, minutes] = value.split(':').map(Number);
      return hours * 60 + minutes;
    };
    const effectiveEnd = endOfDay ? '24:00' : end;
    const input: ExplainInput = {
      roomLabel: room.name,
      start,
      end: effectiveEnd,
      isAvailable: result,
      reasonCode: availabilityReason({
        start: toMinutes(start),
        end: endOfDay ? 1440 : toMinutes(end),
        now: toMinutes(now),
        blocked,
        bookings: room.bookings,
      }),
    };

    const failingAdapter = async () => {
      throw new Error('Simulated adapter failure');
    };

    try {
      const text = await explainAvailability(input, simulateFailure ? failingAdapter : mockAdapter, 800);
      setExplanation(text);
    } catch (caught) {
      setExplanationError(caught instanceof Error ? caught.message : 'Could not explain availability.');
      setExplanation('');
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      <div className="explain-controls">
        <button onClick={explain}>Explain availability</button>
        <label className="inline"><input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} /> Simulate API failure</label>
      </div>
      {explanationError && <p className="error">{explanationError}</p>}
      {explanation && (
        <section className="explanation" aria-label="Generated explanation">
          <h2>Generated explanation (mock), not a booking decision</h2>
          <p>{explanation}</p>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
