import { describe, expect, test } from 'vitest';
import { TaskError, TaskStore } from '@/lib/tasks';

describe('TaskStore', () => {
  test('starts with the synthetic seed', () => {
    const s = new TaskStore();
    expect(s.list().map((t) => t.id)).toEqual(['t1', 't2', 't3']);
  });

  test('create trims the title and assigns the next id', () => {
    const s = new TaskStore();
    expect(s.create('  Plan the sprint ')).toEqual({ id: 't4', title: 'Plan the sprint', done: false });
    expect(s.list()).toHaveLength(4);
  });

  test('create refuses an empty or overlong title', () => {
    const s = new TaskStore();
    expect(() => s.create('   ')).toThrow(TaskError);
    expect(() => s.create('x'.repeat(201))).toThrow(/200/);
  });

  test('complete marks a task done; unknown id is a 404', () => {
    const s = new TaskStore();
    expect(s.complete('t1').done).toBe(true);
    try {
      s.complete('nope');
      expect.unreachable();
    } catch (e) {
      expect((e as TaskError).status).toBe(404);
    }
  });

  test('remove deletes a task', () => {
    const s = new TaskStore();
    s.remove('t2');
    expect(s.list().map((t) => t.id)).toEqual(['t1', 't3']);
    expect(() => s.remove('t2')).toThrow(/not found/);
  });

  test('list returns copies', () => {
    const s = new TaskStore();
    s.list()[0].done = true;
    expect(s.list()[0].done).toBe(false);
  });
});
