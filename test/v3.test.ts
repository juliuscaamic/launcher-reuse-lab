import { describe, expect, test } from 'vitest';
import { TaskStore } from '@/lib/tasks';

describe('V3', () => {
  test('seeds three tasks and create trims the title', () => {
    const s = new TaskStore();
    expect(s.list()).toHaveLength(3);
    expect(s.create('  Plan V3  ').title).toBe('Plan V3');
  });
});
