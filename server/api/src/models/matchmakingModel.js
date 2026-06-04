const queue = [];

const addToQueue = async (entry) => {
  if (queue.some((item) => item.userId === entry.userId)) {
    return queue.find((item) => item.userId === entry.userId);
  }
  queue.push(entry);
  return entry;
};

const removeFromQueue = async (userId) => {
  const index = queue.findIndex((item) => item.userId === userId);
  if (index >= 0) {
    queue.splice(index, 1);
    return true;
  }
  return false;
};

const exists = (userId) => queue.some((item) => item.userId === userId);

const getQueueLength = (battleType) => {
  if (!battleType) return queue.length;
  return queue.filter((item) => item.battleType === battleType).length;
};

const findMatch = (battleType) => {
  const available = queue.filter((item) => item.battleType === battleType);
  if (available.length >= 2) {
    return available.slice(0, 2);
  }
  return null;
};

export default {
  addToQueue,
  removeFromQueue,
  exists,
  getQueueLength,
  findMatch,
};
