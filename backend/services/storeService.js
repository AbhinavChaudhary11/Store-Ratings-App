import db from "../app.js";

export const getAllStores = async (filters = {}) => {
  let query = `
    SELECT s.*, 
           ROUND(AVG(r.rating), 1) AS rating_avg,
           COUNT(r.id) AS ratings_count
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    WHERE 1
  `;
  const params = [];

  if (filters.name) {
    query += " AND s.name LIKE ?";
    params.push(`%${filters.name}%`);
  }

  if (filters.address) {
    query += " AND s.address LIKE ?";
    params.push(`%${filters.address}%`);
  }

  query += " GROUP BY s.id ORDER BY s.created_at DESC";

  const [rows] = await db.execute(query, params);
  return rows;
};

export const getStoreById = async (id) => {
  const [rows] = await db.execute(`
    SELECT s.*, 
           ROUND(AVG(r.rating), 1) AS rating_avg,
           COUNT(r.id) AS ratings_count
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    WHERE s.id=?
    GROUP BY s.id
  `, [id]);
  return rows[0];
};
