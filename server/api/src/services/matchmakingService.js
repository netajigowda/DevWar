import matchmakingModel from '../models/matchmakingModel.js';
import battleService from './battleService.js';

const joinQueue = async (userId, battleType) => {
  const entry = await matchmakingModel.addToQueue({ userId, battleType, joinedAt: new Date().toISOString() });
  const match = matchmakingModel.findMatch(battleType);

  if (match) {
    for (const player of match) {
      await matchmakingModel.removeFromQueue(player.userId);
    }

    const battle = await battleService.createBattle(
      {
        title: `Match ${battleType.toUpperCase()} ${new Date().toISOString()}`,
        difficulty: 'medium',
      },
      entry.userId,
    );

    return { queued: false, matchCreated: true, battle };
  }

  return { queued: true, battleType, queueSize: matchmakingModel.getQueueLength(battleType) };
};

const leaveQueue = async (userId) => {
  const removed = await matchmakingModel.removeFromQueue(userId);
  return { removed, queueSize: matchmakingModel.getQueueLength() };
};

const getStatus = async (userId) => ({
  inQueue: matchmakingModel.exists(userId),
  queueLength: matchmakingModel.getQueueLength(),
});

export default {
  joinQueue,
  leaveQueue,
  getStatus,
};
