import { openDB } from 'idb';

const DB_NAME = 'habit-tracker-db';
const STORE_NAME = 'habits';

export async function initDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    },
  });
}

export async function getHabits() {
  const db = await initDB();
  return await db.getAll(STORE_NAME);
}

export async function addHabit(habit) {
  const db = await initDB();
  await db.add(STORE_NAME, habit);
}

export async function updateHabit(habit) {
  const db = await initDB();
  await db.put(STORE_NAME, habit);
}

export async function deleteHabit(id) {
  const db = await initDB();
  await db.delete(STORE_NAME, id);
}
