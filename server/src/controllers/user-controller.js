import {
  addUser,
  findUserById,
  listAllUsers,
  modifyUser,
  deleteUser as deleteUserModel,
} from '../models/user-model.js';
import bcrypt from 'bcryptjs';

const getUsers = async (req, res, next) => {
  const result = await listAllUsers();
  if (!result.error) {
    res.json(result);
  } else {
    const error = new Error(result.error);
    error.status = 500;
    return next(error);
  }
};

const getUserById = async (req, res, next) => {
  const user = await findUserById(req.params.id);
  if (!user) {
    const error = new Error('User not found');
    error.status = 404;
    return next(error);
  }
  if (user.error) {
    const error = new Error(user.error);
    error.status = 500;
    return next(error);
  }
  res.json(user);
};

const postUser = async (req, res, next) => {
  const {username, password, email} = req.body;
  if (username && password && email) {
    // Generate a salt for hashing passwords
    const salt = await bcrypt.genSalt(10);
    // Hash the password using bcrypt
    const hashedPassword = await bcrypt.hash(password, salt);
    req.body.password = hashedPassword;

    if (req.file) {
      req.body.avatar = req.file.filename;
    }

    const result = await addUser(req.body);
    if (result.user_id) {
      res.status(201).json({message: 'New user added.', ...result});
    } else {
      const error = new Error('Failed to add user');
      error.status = 500;
      return next(error);
    }
  } else {
    const error = new Error('Missing required fields');
    error.status = 400;
    return next(error);
  }
};

// Modify user information (PUT /api/users/:id)
const putUser = async (req, res, next) => {
  // Jos uusi kuva ladataan, asetetaan sen tiedostonimi avatar-kenttään
  if (req.file) {
    req.body.avatar = req.file.filename;
  }
  // Varmista että tyhjät kentät jätetään pois
  for (const key of Object.keys(req.body)) {
    if (req.body[key] === '') {
      delete req.body[key];
    }
  }
  // Tarkistetaan, että päivitys ei ole tyhjä
  if (Object.keys(req.body).length === 0) {
    const error = new Error('No fields to update');
    error.status = 400;
    return next(error);
  }

  // Hashataan salasana jos se syötettiin
  if (req.body.password) {
    const salt = await bcrypt.genSalt(10);
    req.body.password = await bcrypt.hash(req.body.password, salt);
  }

  const result = await modifyUser(req.params.id, req.body, req.user);
  if (!result) {
    const error = new Error('User not found');
    error.status = 404;
    return next(error);
  }
  if (result.error) {
    const error = new Error(result.error);
    error.status = 500;
    return next(error);
  }
  res.json(result);
};

const deleteUser = async (req, res, next) => {
  const result = await deleteUserModel(req.params.id, req.user);
  if (!result) {
    const error = new Error('User not found');
    error.status = 404;
    return next(error);
  }
  if (result.error) {
    const error = new Error(result.error);
    error.status = 500;
    return next(error);
  }
  res.json(result);
};

export {getUsers, getUserById, postUser, putUser, deleteUser};
