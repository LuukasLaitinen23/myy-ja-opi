import promisePool from '../utils/database.js';

// Hakee kaikki tietyn käyttäjän saamat arvostelut
const listReviewsBySellerId = async (sellerId) => {
  try {
    const sql = `
      SELECT
        r.review_id,
        r.rating,
        r.created_at,
        r.reviewer_id,
        u.username AS reviewer_username,
        r.seller_id
      FROM reviews r
      JOIN users u ON r.reviewer_id = u.user_id
      WHERE r.seller_id = ?
      ORDER BY r.created_at DESC
    `;
    const [rows] = await promisePool.query(sql, [sellerId]);
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Hakee yksittäisen arvostelun ID:llä
const findReviewById = async (id) => {
  try {
    const [rows] = await promisePool.query(
      'SELECT * FROM reviews WHERE review_id = ?',
      [id]
    );
    return rows[0];
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Lisää uuden arvostelun
const addReview = async (review) => {
  const {rating, reviewer_id, seller_id} = review;
  try {
    const sql = `
      INSERT INTO reviews (rating, reviewer_id, seller_id)
      VALUES (?, ?, ?)
    `;
    const [result] = await promisePool.execute(sql, [
      rating,
      reviewer_id,
      seller_id,
    ]);
    return {review_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Muokkaa olemassa olevaa arvostelua (rating)
const modifyReview = async (reviewId, rating) => {
  try {
    const sql = 'UPDATE reviews SET rating = ? WHERE review_id = ?';
    const [result] = await promisePool.execute(sql, [rating, reviewId]);
    return result.affectedRows > 0;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Poistaa arvostelun
const deleteReview = async (reviewId) => {
  try {
    const sql = 'DELETE FROM reviews WHERE review_id = ?';
    const [result] = await promisePool.execute(sql, [reviewId]);
    return result.affectedRows > 0;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

export {
  listReviewsBySellerId,
  findReviewById,
  addReview,
  modifyReview,
  deleteReview,
};
