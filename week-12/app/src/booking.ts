import { invalidTimeResult, parseTime, validateDuration } from './validation';

// The availability decision, extracted from App.tsx (Practice #07, Task 1).
// The conditions are copied from the page unchanged.

export type Interval = { start: number; end: number };

export type BookingRequest = {
  start: number; // minutes after midnight, e.g. 600 = 10:00
  end: number; // minutes after midnight, 1440 = 24:00
  now: number; // the supplied current time, in minutes
  blocked: boolean; // true when the room is blocked
  bookings: Interval[]; // the room's existing bookings
};

export type AvailabilityReason = 'available' | 'invalid_time' | 'past_time' | 'too_long' | 'room_blocked' | 'overlap';

export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): AvailabilityReason {
  if (!(0 <= start && start < end && end <= 1440)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > 120) return 'too_long';
  if (blocked) return 'room_blocked';
  for (const b of bookings) {
    if (start < b.end && end > b.start) return 'overlap';
  }
  // keep the room's list current with the slot that was just found free
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

// The page's decision for one request, as a pure function (Week 10, R1).
// It turns the form values into minutes, validates them, and returns either an
// error or a result, never both. canBook above is unchanged.
export type AvailabilityForm = {
  start: string; // 'HH:MM'
  end: string; // 'HH:MM', ignored when endOfDay is true
  now: string; // 'HH:MM'
  endOfDay: boolean; // true when the request ends at 24:00
  blocked: boolean;
  bookings: Interval[];
};

export type AvailabilityResult = { result: boolean | null; error: string };

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};

export function checkAvailability({ start, end, now, endOfDay, blocked, bookings }: AvailabilityForm): AvailabilityResult {
  if (!start || !now || (!end && !endOfDay)) {
    return { result: null, error: 'Fill in the current time, the start and the end.' };
  }
  const s = toMinutes(start);
  const e = endOfDay ? 1440 : toMinutes(end);
  const n = toMinutes(now);
  if (!(s < e)) {
    return { result: null, error: 'The end time must be after the start time.' };
  }
  return { result: canBook({ start: s, end: e, now: n, blocked, bookings }), error: '' };
}

export type ContractBooking = Interval & { id: string };
export type ContractReasonCode = AvailabilityReason;

export type ContractRequest = {
  start: string;
  durationMinutes: number;
  roomBlocked: boolean;
  now: string;
  bookings: ContractBooking[];
};

export type ContractResult = {
  isAvailable: boolean;
  reasonCode: ContractReasonCode;
  message: string;
};

const formatContractTime = (minutes: number) =>
  minutes === 1440 ? '24:00' : `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export function checkContract({
  start,
  durationMinutes,
  roomBlocked,
  now,
  bookings,
}: ContractRequest): ContractResult {
  const startMinutes = parseTime(start);
  const nowMinutes = parseTime(now);
  if (startMinutes === null || nowMinutes === null) {
    const invalid = invalidTimeResult();
    return { isAvailable: false, reasonCode: invalid.reasonCode, message: invalid.message };
  }

  const duration = validateDuration(startMinutes, durationMinutes);
  if (duration.reasonCode === 'invalid_time') {
    return { isAvailable: false, reasonCode: duration.reasonCode, message: duration.message };
  }
  if (startMinutes <= nowMinutes) {
    return {
      isAvailable: false,
      reasonCode: 'past_time',
      message: 'Choose a start time later than now.',
    };
  }
  if (duration.reasonCode === 'too_long') {
    return { isAvailable: false, reasonCode: duration.reasonCode, message: duration.message };
  }
  if (roomBlocked) {
    return { isAvailable: false, reasonCode: 'room_blocked', message: 'Room A-101 is blocked.' };
  }

  const end = duration.end;
  for (const booking of bookings) {
    if (startMinutes < booking.end && end > booking.start) {
      return {
        isAvailable: false,
        reasonCode: 'overlap',
        message: `Overlaps the booking ${formatContractTime(booking.start)}-${formatContractTime(booking.end)}.`,
      };
    }
  }
  return {
    isAvailable: true,
    reasonCode: 'available',
    message: `Room A-101 is available ${start}-${formatContractTime(end)}.`,
  };
}
