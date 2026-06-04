const users = new Map();

const save = async (user) => {
  users.set(user.id, user);
  return user;
};

const findByEmail = async (email) => Array.from(users.values()).find((user) => user.email === email);
const findById = async (id) => users.get(id);

export default {
  save,
  findByEmail,
  findById,
};
