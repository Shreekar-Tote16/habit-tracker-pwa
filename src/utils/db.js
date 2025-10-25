import { openDB } from 'idb';

export const initDB = async () => {
  return openDB('POCDB', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('formData')) {
        db.createObjectStore('formData', { keyPath: 'id' });
      }
    },
  });
};

export const saveFormData = async (data) => {
  const db = await initDB();
  await db.put('formData', { id: 1, ...data });
};

export const getFormData = async () => {
  const db = await initDB();
  return await db.get('formData', 1);
};
