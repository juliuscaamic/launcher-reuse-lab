import { store } from '@/lib/tasks';

export const dynamic = 'force-dynamic';

export default function Home() {
  const tasks = store.list();
  return (
    <main>
      <h1>Tasks</h1>
      <p>{tasks.filter((t) => !t.done).length} open of {tasks.length}</p>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.done ? 'done' : 'open'}: {t.title}
          </li>
        ))}
      </ul>
    </main>
  );
}
