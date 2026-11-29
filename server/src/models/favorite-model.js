import promisePool from '../utils/database.js';

// Hakee tietyn tuotteen tykkäykset (ja määrän)
const findFavoritesByProductId = async (productId) => {
  const sql = `
    SELECT user_id, product_id
    FROM favorites
    WHERE product_id = ?
  `;
  const [rows] = await promisePool.execute(sql, [productId]);
  return rows;
};

// Hakee kirjautuneen käyttäjän omat tykätyt tuotteet
const findFavoritesByUserId = async (userId) => {
  const sql = `
SELECT products.*
FROM favorites
JOIN products ON favorites.product_id = products.product_id
WHERE favorites.user_id = ?
ORDER BY favorites.created_at DESC

  `;
  const [rows] = await promisePool.execute(sql, [userId]);
  return rows;
};

// Lisää tykkäys
const addFavorite = async (userId, productId) => {
  try {
    const sql = `
      INSERT INTO favorites (user_id, product_id)
      VALUES (?, ?)
    `;
    const [result] = await promisePool.execute(sql, [userId, productId]);
    if (result.affectedRows === 0) {
      return false;
    }
    return {user_id: userId, product_id: Number(productId)};
  } catch (e) {
    // Jos käyttäjä on jo tykännyt tuotteesta (Duplicate entry)
    if (e.code === 'ER_DUP_ENTRY') {
      return {error: 'Olet jo tykännyt tästä tuotteesta'};
    }
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Poistaa käyttäjän oman tykkäyksen tietyltä tuotteelta
const deleteFavorite = async (userId, productId) => {
  try {
    const sql = `
      DELETE FROM favorites
      WHERE user_id = ? AND product_id = ?
    `;
    const [result] = await promisePool.execute(sql, [userId, productId]);
    if (result.affectedRows === 0) {
      return false;
    }
    return {message: 'Favorite removed', product_id: Number(productId)};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

export {
  findFavoritesByProductId,
  findFavoritesByUserId,
  addFavorite,
  deleteFavorite,
};
