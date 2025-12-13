import { Novel, Chapter, Character, WorldSetting } from '../types';

const DB_NAME = 'ai-novel-creator-db';
const DB_VERSION = 1;

class DBService {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = (event) => {
        console.error("IndexedDB error:", event);
        reject("Could not open database");
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Novels Store
        if (!db.objectStoreNames.contains('novels')) {
          const novelStore = db.createObjectStore('novels', { keyPath: 'id' });
          novelStore.createIndex('updatedAt', 'updatedAt', { unique: false });
        }

        // Chapters Store
        if (!db.objectStoreNames.contains('chapters')) {
          const chapterStore = db.createObjectStore('chapters', { keyPath: 'id' });
          chapterStore.createIndex('novelId', 'novelId', { unique: false });
          chapterStore.createIndex('order', 'order', { unique: false });
        }

        // Characters Store
        if (!db.objectStoreNames.contains('characters')) {
          const charStore = db.createObjectStore('characters', { keyPath: 'id' });
          charStore.createIndex('novelId', 'novelId', { unique: false });
        }

        // World Settings Store
        if (!db.objectStoreNames.contains('world_settings')) {
          const worldStore = db.createObjectStore('world_settings', { keyPath: 'id' });
          worldStore.createIndex('novelId', 'novelId', { unique: false });
        }
      };
    });
  }

  private getStore(storeName: string, mode: IDBTransactionMode): IDBObjectStore {
    if (!this.db) throw new Error("Database not initialized");
    const transaction = this.db.transaction(storeName, mode);
    return transaction.objectStore(storeName);
  }

  // --- Novel Operations ---

  async getAllNovels(): Promise<Novel[]> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('novels', 'readonly');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result.sort((a, b) => b.updatedAt - a.updatedAt));
      request.onerror = () => reject(request.error);
    });
  }

  async saveNovel(novel: Novel): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('novels', 'readwrite');
      const request = store.put(novel);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async deleteNovel(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const store = this.getStore('novels', 'readwrite');
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
  }

  // --- Chapter Operations ---

  async getChapters(novelId: string): Promise<Chapter[]> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('chapters', 'readonly');
      const index = store.index('novelId');
      const request = index.getAll(novelId);
      request.onsuccess = () => {
        const chapters = request.result as Chapter[];
        resolve(chapters.sort((a, b) => a.order - b.order));
      };
      request.onerror = () => reject(request.error);
    });
  }

  async saveChapter(chapter: Chapter): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('chapters', 'readwrite');
      const request = store.put(chapter);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async deleteChapter(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const store = this.getStore('chapters', 'readwrite');
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
  }

  // --- Character Operations ---

  async getCharacters(novelId: string): Promise<Character[]> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('characters', 'readonly');
      const index = store.index('novelId');
      const request = index.getAll(novelId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async saveCharacter(character: Character): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('characters', 'readwrite');
      const request = store.put(character);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async deleteCharacter(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const store = this.getStore('characters', 'readwrite');
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
  }

  // --- World Settings Operations ---
  
  async getWorldSettings(novelId: string): Promise<WorldSetting[]> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('world_settings', 'readonly');
      const index = store.index('novelId');
      const request = index.getAll(novelId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async saveWorldSetting(setting: WorldSetting): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getStore('world_settings', 'readwrite');
      const request = store.put(setting);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

export const dbService = new DBService();
