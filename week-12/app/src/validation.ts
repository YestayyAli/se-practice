export type DurationValidation =
  | { reasonCode: null; message: ''; end: number }
  | { reasonCode: 'invalid_time'; message: string; end: null }
  | { reasonCode: 'too_long'; message: string; end: null };

const INVALID_TIME_MESSAGE = 'Enter a duration from 1 to 120 minutes.';
const TOO_LONG_MESSAGE = 'A booking can last at most 120 minutes.';

export function parseTime(value: string): number | null {
  const match = /^(?:([01]\d|2[0-3])):([0-5]\d)$/.exec(value);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function validateDuration(start: number, durationMinutes: number): DurationValidation {
  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0 || start + durationMinutes > 1440) {
    return { reasonCode: 'invalid_time', message: INVALID_TIME_MESSAGE, end: null };
  }
  if (durationMinutes > 120) {
    return { reasonCode: 'too_long', message: TOO_LONG_MESSAGE, end: null };
  }
  return { reasonCode: null, message: '', end: start + durationMinutes };
}

export function invalidTimeResult(): Extract<DurationValidation, { reasonCode: 'invalid_time' }> {
  return { reasonCode: 'invalid_time', message: INVALID_TIME_MESSAGE, end: null };
}

