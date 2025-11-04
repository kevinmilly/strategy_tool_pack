import localforage from 'localforage';
localforage.config({ name: 'strategic-trainer', storeName: 'kv' });

export async function kvSet<T>(key: string, value: T): Promise<void> {
  await localforage.setItem(key, value as any);
}
export async function kvGet<T>(key: string, fallback: T): Promise<T> {
  const v = await localforage.getItem<T>(key);
  return v ?? fallback;
}
