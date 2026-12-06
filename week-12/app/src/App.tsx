import { useState } from 'react';
import { checkContract, type ContractBooking, type ContractResult } from './booking';
import { explainAvailability, mockAdapter, type ExplainInput } from './explain';
import { parseTime } from './validation';

const BOOKINGS: ContractBooking[] = [
  { id: 'B1', start: 600, end: 660 },
  { id: 'B2', start: 840, end: 900 },
];

const formatTime = (minutes: number) =>
  minutes === 1440 ? '24:00' : `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export default function App() {
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [result, setResult] = useState<ContractResult | null>(null);
  const [checkedInput, setCheckedInput] = useState<ExplainInput | null>(null);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [explanationError, setExplanationError] = useState('');

  function clearExplanation() {
    setExplanation('');
    setExplanationError('');
  }

  function check() {
    const decision = checkContract({ start, durationMinutes, roomBlocked, now, bookings: BOOKINGS });
    setResult(decision);
    clearExplanation();

    const startMinutes = parseTime(start);
    const endMinutes = startMinutes === null ? null : startMinutes + durationMinutes;
    if (
      startMinutes === null ||
      endMinutes === null ||
      !Number.isInteger(durationMinutes) ||
      durationMinutes <= 0 ||
      endMinutes > 1440
    ) {
      setCheckedInput(null);
      return;
    }

    setCheckedInput({
      roomLabel: 'Room A-101',
      start,
      end: formatTime(endMinutes),
      isAvailable: decision.isAvailable,
      reasonCode: decision.reasonCode,
    });
  }

  async function explain() {
    setExplanationError('');
    if (checkedInput === null) {
      setExplanationError('Check a valid availability request before explaining it.');
      setExplanation('');
      return;
    }

    const failingAdapter = async () => {
      throw new Error('Simulated adapter failure');
    };

    try {
      const text = await explainAvailability(checkedInput, simulateFailure ? failingAdapter : mockAdapter, 800);
      setExplanation(text);
    } catch (caught) {
      setExplanationError(caught instanceof Error ? caught.message : 'Could not explain availability.');
      setExplanation('');
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <p>Room A-101</p>
      <div className="row">
        <label>Current time<input type="time" value={now} onChange={e => { setNow(e.target.value); clearExplanation(); }} /></label>
        <label>Start<input type="time" value={start} onChange={e => { setStart(e.target.value); clearExplanation(); }} /></label>
        <label>Duration (minutes)
          <input
            type="number"
            min="1"
            step="1"
            value={durationMinutes}
            onChange={e => { setDurationMinutes(e.target.valueAsNumber); clearExplanation(); }}
          />
        </label>
        <label className="inline"><input type="checkbox" checked={roomBlocked} onChange={e => { setRoomBlocked(e.target.checked); clearExplanation(); }} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {result && (
        <section className={`result ${result.isAvailable ? 'available' : 'unavailable'}`} aria-live="polite">
          <p>{result.isAvailable ? 'Available' : 'Unavailable'}</p>
          <p>{result.reasonCode}</p>
          <p>{result.message}</p>
        </section>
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
      <ul>{BOOKINGS.map(booking => <li key={booking.id}>{booking.id}: {formatTime(booking.start)}-{formatTime(booking.end)}</li>)}</ul>
    </main>
  );
}
