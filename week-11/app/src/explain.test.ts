import { describe, test, expect, vi } from 'vitest';
import { explainAvailability, mockAdapter, type ExplainInput } from './explain';

const available: ExplainInput = {
  roomLabel: 'Room A-101',
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'available',
};

describe('explain availability', () => {
  test('E1: available input gets a matching mock explanation', async () => {
    await expect(explainAvailability(available, mockAdapter, 100)).resolves.toContain('available');
  });

  test('E6: blank room label is rejected before the adapter runs', async () => {
    const adapter = vi.fn(mockAdapter);
    await expect(explainAvailability({ ...available, roomLabel: '  ' }, adapter, 100)).rejects.toThrow('Room label');
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E7: a long room label is rejected before the adapter runs', async () => {
    const adapter = vi.fn(mockAdapter);
    await expect(explainAvailability({ ...available, roomLabel: 'x'.repeat(61) }, adapter, 100)).rejects.toThrow('Room label');
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E8: a never-resolving adapter times out into the fallback', async () => {
    const neverAnswers = () => new Promise<{ explanation: string }>(() => undefined);
    const text = await explainAvailability(available, neverAnswers, 10);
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
