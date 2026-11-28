import express from 'express';
import {authenticateToken} from '../middlewares/authentication.js';
import {
  getCommentsByProductId,
  postComment,
  putComment,
  deleteComment,
} from '../controllers/comment-controller.js';

const commentRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Tuotteiden kommenttien hallinta
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Comment:
 *       type: object
 *       properties:
 *         comment_id:
 *           type: integer
 *           example: 1
 *         content:
 *           type: string
 *           example: "Onko laskimessa paristot mukana?"
 *         created_at:
 *           type: string
 *           format: date-time
 *         product_id:
 *           type: integer
 *           example: 1
 *         user_id:
 *           type: integer
 *           example: 2
 *         username:
 *           type: string
 *           example: laura_o
 *         avatar:
 *           type: string
 *           nullable: true
 *           example: user-svgrepo-com.svg
 */

/**
 * @swagger
 * /api/comments/product/{productId}:
 *   get:
 *     summary: Hakee tietyn tuotteen kaikki kommentit
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Tuotteen ID
 *     responses:
 *       200:
 *         description: Lista tuotteen kommenteista
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Comment'
 */
commentRouter.route('/product/:productId').get(getCommentsByProductId);

/**
 * @swagger
 * /api/comments:
 *   post:
 *     summary: Lisää uuden kommentin tuotteelle
 *     tags: [Comments]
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
 *               - content
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 2
 *               content:
 *                 type: string
 *                 example: "Tuleeko airfryerin mukana lisävarusteita?"
 *     responses:
 *       201:
 *         description: Kommentti lisätty
 *       400:
 *         description: Virheellinen pyyntö tai puuttuvat kentät
 *       401:
 *         description: Kirjautuminen vaaditaan
 */
commentRouter.route('/').post(authenticateToken, postComment);

/**
 * @swagger
 * /api/comments/{id}:
 *   put:
 *     summary: Muokkaa omaa kommenttia (tai admin muokkaa mitä tahansa kommenttia)
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Kommentin ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: "Muokattu kommentti: Sopisiko haku klo 14?"
 *     responses:
 *       200:
 *         description: Kommentti päivitetty
 *       400:
 *         description: Virheellinen pyyntö
 *       401:
 *         description: Kirjautuminen vaaditaan
 *       404:
 *         description: Kommenttia ei löytynyt tai ei käyttöoikeutta
 *   delete:
 *     summary: Poistaa oman kommentin (tai admin poistaa minkä tahansa kommentin)
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Kommentin ID
 *     responses:
 *       200:
 *         description: Kommentti poistettu
 *       401:
 *         description: Kirjautuminen vaaditaan
 *       404:
 *         description: Kommenttia ei löytynyt tai ei käyttöoikeutta
 */
commentRouter
  .route('/:id')
  .put(authenticateToken, putComment)
  .delete(authenticateToken, deleteComment);

export default commentRouter;
