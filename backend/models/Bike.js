const pool = require('../config/database');

class Bike {
  static async create({ brand, model, year, price, kilometers_driven, location, image_url, seller_id }) {
    const query = `
      INSERT INTO bikes (brand, model, year, price, kilometers_driven, location, image_url, seller_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    const values = [brand, model, year, price, kilometers_driven, location, image_url, seller_id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findAll(filters = {}) {
    let query = `
      SELECT b.*, u.name as seller_name, u.email as seller_email
      FROM bikes b
      LEFT JOIN users u ON b.seller_id = u.id
    `;
    const conditions = [];
    const values = [];
    let paramCount = 0;

    if (filters.search) {
      paramCount++;
      conditions.push(`(LOWER(b.brand) LIKE $${paramCount} OR LOWER(b.model) LIKE $${paramCount})`);
      values.push(`%${filters.search.toLowerCase()}%`);
    }

    if (filters.brand) {
      paramCount++;
      conditions.push(`LOWER(b.brand) = $${paramCount}`);
      values.push(filters.brand.toLowerCase());
    }

    if (filters.model) {
      paramCount++;
      conditions.push(`LOWER(b.model) = $${paramCount}`);
      values.push(filters.model.toLowerCase());
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY b.created_at DESC';

    const result = await pool.query(query, values);
    return result.rows;
  }

  static async findById(id) {
    const query = `
      SELECT b.*, u.name as seller_name, u.email as seller_email
      FROM bikes b
      LEFT JOIN users u ON b.seller_id = u.id
      WHERE b.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async update(id, { brand, model, year, price, kilometers_driven, location, image_url }) {
    const query = `
      UPDATE bikes 
      SET brand = $1, model = $2, year = $3, price = $4, 
          kilometers_driven = $5, location = $6, image_url = $7, 
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $8
      RETURNING *
    `;
    const values = [brand, model, year, price, kilometers_driven, location, image_url, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async delete(id) {
    const query = 'DELETE FROM bikes WHERE id = $1';
    await pool.query(query, [id]);
  }

  static async findBySellerId(sellerId) {
    const query = `
      SELECT b.*, u.name as seller_name, u.email as seller_email
      FROM bikes b
      LEFT JOIN users u ON b.seller_id = u.id
      WHERE b.seller_id = $1
      ORDER BY b.created_at DESC
    `;
    const result = await pool.query(query, [sellerId]);
    return result.rows;
  }
}

module.exports = Bike;
