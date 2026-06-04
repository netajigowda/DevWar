const battles = new Map();

const save = async (battle) => {
  battles.set(battle.id, battle);
  return battle;
};

const update = async (battle) => {
  battles.set(battle.id, battle);
  return battle;
};

const findById = async (id) => battles.get(id);
const getAll = async () => Array.from(battles.values());

export default {
  save,
  update,
  findById,
  getAll,
};
