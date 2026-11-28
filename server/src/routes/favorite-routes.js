import express from 'express';
import {authenticateToken} from '../middlewares/authentication.js';
import {
  getFavoritesByProduct,
  getFavoritesByUser,
  postFavorite,
  deleteFavorite,
} from '../controllers/favorite-controller.js';

const favoriteRouter = express.Router();

// Hakee tietyn tuotteen tykkäykset ja määrän
favoriteRouter.route('/product/:productId').get(getFavoritesByProduct);

// Hakee tietyn käyttäjän tykätyt tuotteet
favoriteRouter.route('/user/:userId').get(getFavoritesByUser);

// Lisää tykkäyksen kirjautuneelle käyttäjälle
favoriteRouter.route('/').post(authenticateToken, postFavorite);

// Poistaa kirjautuneen käyttäjän tykkäyksen tietyltä tuotteelta
favoriteRouter.route('/:productId').delete(authenticateToken, deleteFavorite);

export default favoriteRouter;
