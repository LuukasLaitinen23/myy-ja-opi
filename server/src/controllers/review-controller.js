import {
  listReviewsBySellerId,
  findReviewById,
  addReview,
  modifyReview,
  deleteReview,
} from '../models/review-model.js';

// Hakee myyjän saamat arvostelut (esim. GET /api/reviews/seller/:sellerId)
const getReviewsBySeller = async (req, res, next) => {
  const result = await listReviewsBySellerId(req.params.sellerId);
  if (!result.error) {
    res.json(result);
  } else {
    const error = new Error(result.error);
    error.status = 500;
    return next(error);
  }
};

// Lisää uuden arvostelun
const postReview = async (req, res, next) => {
  const {rating, seller_id} = req.body;
  const reviewer_id = req.user.user_id;

  // Estetään itsensä arvostelu
  if (Number(reviewer_id) === Number(seller_id)) {
    const error = new Error('Et voi arvostella itseäsi.');
    error.status = 400;
    return next(error);
  }

  const result = await addReview({rating, reviewer_id, seller_id});
  if (!result.error) {
    res.status(201).json({message: 'Arvostelu lisätty', ...result});
  } else {
    const error = new Error(result.error);
    error.status = 500;
    return next(error);
  }
};

// Päivittää arvostelun
const putReview = async (req, res, next) => {
  const reviewId = req.params.id;
  const {rating} = req.body;

  const existingReview = await findReviewById(reviewId);
  if (!existingReview) {
    const error = new Error('Arvostelua ei löydy');
    error.status = 404;
    return next(error);
  }

  // Tarkistetaan oikeudet (vain arvostelun tekijä tai admin)
  if (
    existingReview.reviewer_id !== req.user.user_id &&
    req.user.user_level !== 1
  ) {
    const error = new Error('Ei oikeuksia muokata tätä arvostelua');
    error.status = 403;
    return next(error);
  }

  const success = await modifyReview(reviewId, rating);
  if (success && !success.error) {
    res.json({message: 'Arvostelu päivitetty'});
  } else {
    const error = new Error('Arvostelun päivittäminen epäonnistui');
    error.status = 500;
    return next(error);
  }
};

// Poistaa arvostelun
const removeReview = async (req, res, next) => {
  const reviewId = req.params.id;

  const existingReview = await findReviewById(reviewId);
  if (!existingReview) {
    const error = new Error('Arvostelua ei löydy');
    error.status = 404;
    return next(error);
  }

  if (
    existingReview.reviewer_id !== req.user.user_id &&
    req.user.user_level !== 1
  ) {
    const error = new Error('Ei oikeuksia poistaa tätä arvostelua');
    error.status = 403;
    return next(error);
  }

  const success = await deleteReview(reviewId);
  if (success && !success.error) {
    res.json({message: 'Arvostelu poistettu'});
  } else {
    const error = new Error('Arvostelun poistaminen epäonnistui');
    error.status = 500;
    return next(error);
  }
};

export {getReviewsBySeller, postReview, putReview, removeReview};
