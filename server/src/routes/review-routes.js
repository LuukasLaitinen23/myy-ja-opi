import express from 'express';
import {
  getReviewsBySeller,
  postReview,
  putReview,
  removeReview,
} from '../controllers/review-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const reviewRouter = express.Router();

// Julkinen reitti
reviewRouter.get('/seller/:sellerId', getReviewsBySeller);

// Suojatut reitit
reviewRouter.post('/', authenticateToken, postReview);
reviewRouter.put('/:id', authenticateToken, putReview);
reviewRouter.delete('/:id', authenticateToken, removeReview);

export default reviewRouter;
