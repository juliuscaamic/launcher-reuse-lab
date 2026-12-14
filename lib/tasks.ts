// In-memory task list with synthetic seed data. No database: state resets on every cold start.
export type Task = { id: string; title: string; done: boolean };

const SEED: Task[] = [
  { id: 't1', title: 'Write the weekly summary', done: false },
  { id: 't2', title: 'Water the office plants', done: true },
  { id: 't3', title: 'Book the team lunch', done: false },
];

export class TaskStore {
  #tasks: Task[];
  #next: number;

  constructor(seed: Task[] = SEED) {
    this.#tasks = seed.map((t) => ({ ...t }));
    this.#next = seed.length + 1;
  }

  list(): Task[] {
    return this.#tasks.map((t) => ({ ...t }));
  }

  create(title: string): Task {
    const clean = title.trim();
    if (!clean) throw new TaskError('title is required');
    if (clean.length > 200) throw new TaskError('title is longer than 200 characters');
    const task = { id: `t${this.#next++}`, title: clean, done: false };
    this.#tasks.push(task);
    return { ...task };
  }

  complete(id: string): Task {
    const task = this.#tasks.find((t) => t.id === id);
    if (!task) throw new TaskError(`task ${id} not found`, 404);
    task.done = true;
    return { ...task };
  }

  remove(id: string): void {
    const i = this.#tasks.findIndex((t) => t.id === id);
    if (i < 0) throw new TaskError(`task ${id} not found`, 404);
    this.#tasks.splice(i, 1);
  }
}

export class TaskError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

export const store = new TaskStore();
