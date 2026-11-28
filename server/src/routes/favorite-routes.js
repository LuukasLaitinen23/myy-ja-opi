import express from 'express';
import {authenticateToken} from '../middlewares/authentication.js';
import {
  getFavoritesByProduct,
  getFavoritesByUser,
  postFavorite,
  deleteFavorite,
} from '../controllers/favorite-controller.js';

const favoriteRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: Favorites
 *   description: Tuotteiden tykkäysten (suosikkien) hallinta
 */

/**
 * @swagger
 * /api/favorites/product/{productId}:
 *   get:
 *     summary: Hakee tietyn tuotteen tykkäykset ja kokonaismäärän
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Tuotteen ID
 *     responses:
 *       200:
 *         description: Tuotteen tykkäykset ja määrä haettu onnistuneesti
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 product_id:
 *                   type: integer
 *                   example: 2
 *                 count:
 *                   type: integer
 *                   example: 3
 *                 favorites:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       user_id:
 *                         type: integer
 *                         example: 4
 *                       product_id:
 *                         type: integer
 *                         example: 2
 */
favoriteRouter.route('/product/:productId').get(getFavoritesByProduct);

/**
 * @swagger
 * /api/favorites/user/{userId}:
 *   get:
 *     summary: Hakee tietyn käyttäjän tykkäämät tuotteet
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Käyttäjän ID
 *     responses:
 *       200:
 *         description: Lista käyttäjän tykkäämistä tuotteista
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
favoriteRouter.route('/user/:userId').get(getFavoritesByUser);

/**
 * @swagger
 * /api/favorites:
 *   post:
 *     summary: Lisää tykkäyksen tuotteelle kirjautuneelle käyttäjälle
 *     tags: [Favorites]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Tykkäys lisätty
 *       400:
 *         description: Virheellinen pyyntö tai tuotteesta on jo tykätty
 *       401:
 *         description: Kirjautuminen vaaditaan (puuttuva tai virheellinen token)
 */
favoriteRouter.route('/').post(authenticateToken, postFavorite);

/**
 * @swagger
 * /api/favorites/{productId}:
 *   delete:
 *     summary: Poistaa kirjautuneen käyttäjän tykkäyksen tuotteesta
 *     tags: [Favorites]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Tuotteen ID, jolta tykkäys poistetaan
 *     responses:
 *       200:
 *         description: Tykkäys poistettu
 *       401:
 *         description: Kirjautuminen vaaditaan
 *       404:
 *         description: Tykkäystä ei löytynyt
 */
favoriteRouter.route('/:productId').delete(authenticateToken, deleteFavorite);

export default favoriteRouter;
