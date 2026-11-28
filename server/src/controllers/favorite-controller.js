import {
  findFavoritesByProductId,
  findFavoritesByUserId,
  addFavorite,
  deleteFavorite as removeFavorite,
} from '../models/favorite-model.js';

const getFavoritesByProduct = async (req, res, next) => {
  try {
    const favorites = await findFavoritesByProductId(req.params.productId);
    res.json({
      product_id: Number(req.params.productId),
      count: favorites.length,
      favorites,
    });
  } catch (error) {
    next(error);
  }
};

const getFavoritesByUser = async (req, res, next) => {
  try {
    const favorites = await findFavoritesByUserId(req.params.userId);
    res.json(favorites);
  } catch (error) {
    next(error);
  }
};

const postFavorite = async (req, res, next) => {
  try {
    const {product_id} = req.body;
    if (!product_id) {
      const error = new Error('product_id on pakollinen');
      error.status = 400;
      return next(error);
    }

    const result = await addFavorite(req.user.user_id, product_id);
    if (!result) {
      const error = new Error('Tykkäyksen lisääminen epäonnistui');
      error.status = 400;
      return next(error);
    }
    if (result.error) {
      const error = new Error(result.error);
      error.status = 400;
      return next(error);
    }

    res.status(201).json({message: 'Tykkäys lisätty', result});
  } catch (error) {
    next(error);
  }
};

const deleteFavorite = async (req, res, next) => {
  try {
    const result = await removeFavorite(req.user.user_id, req.params.productId);
    if (!result) {
      const error = new Error('Tykkäystä ei löytynyt');
      error.status = 404;
      return next(error);
    }
    if (result.error) {
      const error = new Error(result.error);
      error.status = 400;
      return next(error);
    }

    res.json(result);
  } catch (error) {
    next(error);
  }
};

export {
  getFavoritesByProduct,
  getFavoritesByUser,
  postFavorite,
  deleteFavorite,
};
