import { v4 as uuidv4 } from 'uuid';
import battleModel from '../models/battleModel.js';

const listBattles = async () => battleModel.getAll();

const getBattle = async (battleId) => {
  const battle = await battleModel.findById(battleId);
  if (!battle) {
    const error = new Error('Battle not found');
    error.status = 404;
    throw error;
  }
  return battle;
};

const createBattle = async ({ title, difficulty }, ownerId) => {
  const battle = {
    id: uuidv4(),
    title,
    difficulty,
    ownerId,
    participants: [ownerId],
    status: 'open',
    createdAt: new Date().toISOString(),
  };

  await battleModel.save(battle);
  return battle;
};

const joinBattle = async (battleId, userId) => {
  const battle = await battleModel.findById(battleId);
  if (!battle) {
    const error = new Error('Battle not found');
    error.status = 404;
    throw error;
  }
  if (battle.participants.includes(userId)) {
    return { message: 'Already joined', battleId };
  }
  battle.participants.push(userId);
  if (battle.participants.length >= 2) {
    battle.status = 'matched';
  }
  await battleModel.update(battle);
  return { message: 'Joined battle', battle };
};

export default {
  listBattles,
  getBattle,
  createBattle,
  joinBattle,
};
