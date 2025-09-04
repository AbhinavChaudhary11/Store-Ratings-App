import db from "../app.js";

export const submitRating = async ({ user_id, store_id, rating, review, review_title }) => {
  const [existing] = await db.execute(`SELECT * FROM ratings WHERE user_id=? AND store_id=?`, [user_id, store_id]);
  if (existing.length > 0) {
    // Update existing rating
    await db.execute(`UPDATE ratings SET rating=?, review=?, review_title=?, updated_at=NOW() WHERE user_id=? AND store_id=?`,
      [rating, review, review_title, user_id, store_id]);
  } else {
    await db.execute(`INSERT INTO ratings (user_id, store_id, rating, review, review_title) VALUES (?,?,?,?,?)`,
      [user_id, store_id, rating, review, review_title]);
  }

  // Update store average
  const [avgRes] = await db.execute(`SELECT AVG(rating) as avg_rating, COUNT(*) as count FROM ratings WHERE store_id=?`, [store_id]);
  await db.execute(`UPDATE stores SET rating_avg=?, ratings_count=?, last_updated_rating=NOW() WHERE id=?`,
    [avgRes[0].avg_rating, avgRes[0].count, store_id]);
};
