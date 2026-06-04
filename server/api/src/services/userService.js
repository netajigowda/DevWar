import { v4 as uuidv4 } from 'uuid';
import userModel from '../models/userModel.js';

const createUser = async ({ email, username, password }) => {
  const user = {
    id: uuidv4(),
    email,
    username,
    password,
    createdAt: new Date().toISOString(),
  };

  await userModel.save(user);
  return user;
};

const findByEmail = async (email) => userModel.findByEmail(email);
const findById = async (id) => userModel.findById(id);

export default {
  createUser,
  findByEmail,
  findById,
};
