const db = require('../config/database');

class UserRepository {
  // 1. Cari user berdasarkan email
  async findByEmail(email) {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  }

  // 2. Cari user berdasarkan ID
  async findById(id) {
    const [rows] = await db.query(
      'SELECT id, nama, email, role, created_at FROM users WHERE id = ?', 
      [id]
    );
    return rows[0] || null;
  }

  // 3. Simpan user baru ke database
  async create({ nama, email, password, role = 'user' }) {
    const [result] = await db.query(
      'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
      [nama, email, password, role]
    );
    return result.insertId;
  }
}

module.exports = new UserRepository();