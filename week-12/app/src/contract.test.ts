import { describe, expect, test } from 'vitest';
import { checkContract, type ContractBooking } from './booking';

const bookings: ContractBooking[] = [
  { id: 'B1', start: 600, end: 660 },
  { id: 'B2', start: 840, end: 900 },
];

function request(start: string, durationMinutes: number, roomBlocked = false) {
  return { start, durationMinutes, roomBlocked, now: '09:00', bookings };
}

describe('Smart Campus availability contract', () => {
  test('T1 11:30 60 min -> available', () => {
    expect(checkContract(request('11:30', 60))).toEqual({
      isAvailable: true,
      reasonCode: 'available',
      message: 'Room A-101 is available 11:30-12:30.',
    });
  });

  test('T2 10:30 60 min -> overlap', () => {
    expect(checkContract(request('10:30', 60))).toEqual({
      isAvailable: false,
      reasonCode: 'overlap',
      message: 'Overlaps the booking 10:00-11:00.',
    });
  });

  test('T3 11:30 60 min blocked -> room_blocked', () => {
    expect(checkContract(request('11:30', 60, true))).toEqual({
      isAvailable: false,
      reasonCode: 'room_blocked',
      message: 'Room A-101 is blocked.',
    });
  });

  test('T4 11:30 0 min -> invalid_time', () => {
    expect(checkContract(request('11:30', 0))).toEqual({
      isAvailable: false,
      reasonCode: 'invalid_time',
      message: 'Enter a duration from 1 to 120 minutes.',
    });
  });

  test('T5 11:30 121 min -> too_long', () => {
    expect(checkContract(request('11:30', 121))).toEqual({
      isAvailable: false,
      reasonCode: 'too_long',
      message: 'A booking can last at most 120 minutes.',
    });
  });

  test('T6 08:00 30 min -> past_time', () => {
    expect(checkContract(request('08:00', 30))).toEqual({
      isAvailable: false,
      reasonCode: 'past_time',
      message: 'Choose a start time later than now.',
    });
  });

  test('T7 13:00 60 min -> available', () => {
    expect(checkContract(request('13:00', 60))).toEqual({
      isAvailable: true,
      reasonCode: 'available',
      message: 'Room A-101 is available 13:00-14:00.',
    });
  });

  test('T8 bookings remain exactly B1 and B2 after T1-T7', () => {
    expect(bookings).toEqual([
      { id: 'B1', start: 600, end: 660 },
      { id: 'B2', start: 840, end: 900 },
    ]);
  });
});
