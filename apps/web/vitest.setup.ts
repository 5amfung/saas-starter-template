import '@testing-library/jest-dom/vitest';

function createTestStorage(): Storage {
  const store = new Map<string, string>();

  return {
    get length() {
      return store.size;
    },
    clear: () => {
      store.clear();
    },
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
  };
}

// Node 25 exposes an experimental localStorage that Vitest's jsdom environment
// can inherit without the browser Storage API methods.
const localStorageCandidate = globalThis.localStorage as Storage | undefined;

if (typeof localStorageCandidate?.clear !== 'function') {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: createTestStorage(),
  });
}
