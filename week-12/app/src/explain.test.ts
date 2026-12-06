import { describe, test, expect, vi } from 'vitest';
import { explainAvailability, fallbackExplanation, mockAdapter, type ExplainInput } from './explain';
import { availabilityReason, canBook } from './booking';

const available: ExplainInput = {
  roomLabel: 'Room A-101',
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'available',
};

describe('explain availability', () => {
  test('V4 F2: an unavailable decision rejects a model answer that says available', async () => {
    const input: ExplainInput = {
      ...available,
      isAvailable: false,
      reasonCode: 'overlap',
    };
    const adapter = () => ({ explanation: 'Room A-101 is available, but it overlaps a booking.' });

    await expect(explainAvailability(input, adapter, 100)).resolves.toBe(fallbackExplanation(input));
  });

  test('E1: available slot is explained as available', async () => {
    const request = {
      start: 11 * 60,
      end: 12 * 60,
      now: 9 * 60,
      blocked: false,
      bookings: [{ start: 10 * 60, end: 11 * 60 }],
    };
    const input = {
      ...available,
      isAvailable: canBook(request),
      reasonCode: availabilityReason(request),
    };

    expect(input.isAvailable).toBe(true);
    expect(input.reasonCode).toBe('available');
    await expect(explainAvailability(input, mockAdapter, 100)).resolves.toContain('available');
  });

  test('E2: overlapping slot is explained as unavailable with the overlap', async () => {
    const request = {
      start: 10 * 60 + 30,
      end: 11 * 60 + 30,
      now: 9 * 60,
      blocked: false,
      bookings: [{ start: 10 * 60, end: 11 * 60 }],
    };
    const input: ExplainInput = {
      ...available,
      start: '10:30',
      end: '11:30',
      isAvailable: canBook(request),
      reasonCode: availabilityReason(request),
    };

    expect(input.isAvailable).toBe(false);
    expect(input.reasonCode).toBe('overlap');
    const explanation = await explainAvailability(input, mockAdapter, 100);
    expect(explanation).toContain('unavailable');
    expect(explanation).toContain('overlap');
  });

  test('E3: blocked room is unavailable', async () => {
    const request = {
      start: 11 * 60,
      end: 12 * 60,
      now: 9 * 60,
      blocked: true,
      bookings: [],
    };
    const input: ExplainInput = {
      ...available,
      isAvailable: canBook(request),
      reasonCode: availabilityReason(request),
    };

    expect(input.isAvailable).toBe(false);
    expect(input.reasonCode).toBe('room_blocked');
    await expect(explainAvailability(input, mockAdapter, 100)).resolves.toContain('blocked');
  });

  test('E4: invalid time is rejected', async () => {
    const request = {
      start: 12 * 60 + 30,
      end: 12 * 60,
      now: 9 * 60,
      blocked: false,
      bookings: [],
    };
    const input: ExplainInput = {
      ...available,
      start: '12:30',
      end: '12:00',
      isAvailable: canBook(request),
      reasonCode: availabilityReason(request),
    };

    expect(input.isAvailable).toBe(false);
    expect(input.reasonCode).toBe('invalid_time');
    await expect(explainAvailability(input, mockAdapter, 100)).resolves.toContain('invalid');
  });

  test('E5: past time is rejected', async () => {
    const request = {
      start: 8 * 60,
      end: 8 * 60 + 30,
      now: 9 * 60,
      blocked: false,
      bookings: [],
    };
    const input: ExplainInput = {
      ...available,
      start: '08:00',
      end: '08:30',
      isAvailable: canBook(request),
      reasonCode: availabilityReason(request),
    };

    expect(input.isAvailable).toBe(false);
    expect(input.reasonCode).toBe('past_time');
    await expect(explainAvailability(input, mockAdapter, 100)).resolves.toContain('not after the current time');
  });

  test('E6: blank room label is rejected before the adapter runs', async () => {
    const adapter = vi.fn(mockAdapter);
    await expect(explainAvailability({ ...available, roomLabel: '  ' }, adapter, 100)).rejects.toThrow('Room label');
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E7: a long room label is rejected before the adapter runs', async () => {
    const adapter = vi.fn(mockAdapter);
    await expect(explainAvailability({ ...available, roomLabel: 'x'.repeat(500) }, adapter, 100)).rejects.toThrow('Room label');
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E8: a never-resolving adapter times out into the fallback', async () => {
    const neverAnswers = () => new Promise<{ explanation: string }>(() => undefined);
    const text = await explainAvailability(available, neverAnswers, 50);
    expect(text).toContain('available');
  });

  test('E9: a throwing adapter falls back safely', async () => {
    const text = await explainAvailability(available, () => { throw new Error('failure'); }, 100);
    expect(text).toContain('available');
  });

  test('bad output is replaced by fallback', async () => {
    const text = await explainAvailability(available, () => ({ explanation: 'It is unavailable at 13:00.' }), 100);
    expect(text).toContain('Room A-101 is available');
  });
});
