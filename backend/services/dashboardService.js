import db from "../app.js";

export async function getAdminDashboard() {
  try {
    const [[{ totalUsers }]] = await db.query("SELECT COUNT(*) AS totalUsers FROM users");
    const [[{ totalStores }]] = await db.query("SELECT COUNT(*) AS totalStores FROM stores");
    const [[{ totalRatings }]] = await db.query("SELECT COUNT(*) AS totalRatings FROM ratings");

    return { totalUsers, totalStores, totalRatings };
  } catch (err) {
    console.error("Error in getAdminDashboard:", err);
    throw err;
  }
}

export async function getOwnerDashboard(ownerId) {
  try {
    // Get all stores owned by this owner with their average rating
    const [stores] = await db.query(
      `SELECT s.id, s.name AS storeName, AVG(r.rating) AS avgRating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.owner_id = ?
       GROUP BY s.id`,
      [ownerId]
    );

    // Get all user ratings for ALL stores owned by this owner
    const [users] = await db.query(
      `SELECT u.name, u.email, r.rating, s.name AS storeName, r.review
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       JOIN stores s ON r.store_id = s.id
       WHERE s.owner_id = ?`,
      [ownerId]
    );

    return { stores, users };
  } catch (err) {
    console.error("Error in getOwnerDashboard:", err);
    throw err;
  }
}

export async function getUserDashboard(userId) {
  try {
    // Get all stores with their average rating
    const [stores] = await db.query(
      `SELECT s.id, s.name, s.email, AVG(r.rating) AS avgRating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       GROUP BY s.id`
    );

    // Get the user's past ratings
    const [myRatings] = await db.query(
      `SELECT r.id, r.rating, s.name AS storeName
       FROM ratings r
       JOIN stores s ON r.store_id = s.id
       WHERE r.user_id = ?`,
      [userId]
    );

    return { stores, myRatings };
  } catch (err) {
    console.error("Error in getUserDashboard:", err);
    throw err;
  }
}

// Add rating function
export async function addRating(userId, storeId, rating) {
  try {
    await db.query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
      [userId, storeId, rating]
    );
    return { success: true };
  } catch (err) {
    console.error("Error in addRating:", err);
    throw err;
  }
}

