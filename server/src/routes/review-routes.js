import express from 'express';
import {
  getReviewsBySeller,
  postReview,
  putReview,
  removeReview,
} from '../controllers/review-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const reviewRouter = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       properties:
 *         review_id:
 *           type: integer
 *           example: 1
 *         rating:
 *           type: integer
 *           example: 5
 *         created_at:
 *           type: string
 *           format: date-time
 *         reviewer_id:
 *           type: integer
 *           example: 2
 *         reviewer_username:
 *           type: string
 *           example: mattim
 *         seller_id:
 *           type: integer
 *           example: 3
 *
 * /api/reviews/seller/{sellerId}:
 *   get:
 *     summary: Hakee kaikki tietyn myyjän saamat arvostelut
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: sellerId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Myyjän käyttäjä-ID
 *     responses:
 *       200:
 *         description: Lista myyjän saamista arvosteluista
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Review'
 *       500:
 *         description: Palvelinvirhe
 *
 * /api/reviews:
 *   post:
 *     summary: Lisää uuden arvostelun myyjälle
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [rating, seller_id]
 *             properties:
 *               rating:
 *                 type: integer
 *                 example: 5
 *               seller_id:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       201:
 *         description: Arvostelu lisätty
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Arvostelu lisätty
 *                 review_id:
 *                   type: integer
 *                   example: 1
 *       400:
 *         description: Et voi arvostella itseäsi
 *       401:
 *         description: Token puuttuu
 *       403:
 *         description: Virheellinen token
 *       500:
 *         description: Palvelinvirhe
 *
 * /api/reviews/{id}:
 *   put:
 *     summary: Päivittää arvostelun arvosanan (vain arvostelun tekijä tai admin)
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Arvostelun ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [rating]
 *             properties:
 *               rating:
 *                 type: integer
 *                 example: 4
 *     responses:
 *       200:
 *         description: Arvostelu päivitetty
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Arvostelu päivitetty
 *       401:
 *         description: Token puuttuu
 *       403:
 *         description: Virheellinen token tai ei oikeuksia muokata tätä arvostelua
 *       404:
 *         description: Arvostelua ei löydy
 *       500:
 *         description: Arvostelun päivittäminen epäonnistui
 *   delete:
 *     summary: Poistaa arvostelun (vain arvostelun tekijä tai admin)
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Arvostelun ID
 *     responses:
 *       200:
 *         description: Arvostelu poistettu
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Arvostelu poistettu
 *       401:
 *         description: Token puuttuu
 *       403:
 *         description: Virheellinen token tai ei oikeuksia poistaa tätä arvostelua
 *       404:
 *         description: Arvostelua ei löydy
 *       500:
 *         description: Arvostelun poistaminen epäonnistui
 */

// Julkinen reitti
reviewRouter.get('/seller/:sellerId', getReviewsBySeller);

// Suojatut reitit
reviewRouter.post('/', authenticateToken, postReview);
reviewRouter.put('/:id', authenticateToken, putReview);
reviewRouter.delete('/:id', authenticateToken, removeReview);

export default reviewRouter;
