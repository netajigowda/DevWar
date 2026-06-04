const historyStore = new Map();

const saveEntry = async (entry) => {
  const existing = historyStore.get(entry.userId) || [];
  const next = [entry, ...existing].slice(0, 100);
  historyStore.set(entry.userId, next);
  return entry;
};

const updateEntry = async (userId, token, patch) => {
  const existing = historyStore.get(userId) || [];
  const updated = existing.map((entry) => {
    if (entry.id !== token) {
      return entry;
    }
    return { ...entry, ...patch };
  });

  historyStore.set(userId, updated);
  return updated.find((entry) => entry.id === token) || null;
};

const getHistory = async (userId) => {
  return historyStore.get(userId) || [];
};

export default {
  saveEntry,
  updateEntry,
  getHistory,
};
