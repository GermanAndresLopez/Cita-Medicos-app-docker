const db = require('../config/db');

class UserModel {
    static async create(name, email, passwordHash, role) {
        const query = `
      INSERT INTO users (name, email, password, role)
      VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at;
    `;
        const values = [name, email, passwordHash, role];
        const { rows } = await db.query(query, values);
        return rows[0];
    }

    static async findByEmail(email) {
        const query = 'SELECT * FROM users WHERE email = $1;';
        const { rows } = await db.query(query, [email]);
        return rows[0];
    }

    static async createPatient(userId, phone, birthDate) {
        const query = `
      INSERT INTO patients (user_id, phone, birth_date)
      VALUES ($1, $2, $3) RETURNING id;
    `;
        const { rows } = await db.query(query, [userId, phone, birthDate]);
        return rows[0];
    }

    static async createDoctor(userId, specialty, phone) {
        const query = `
      INSERT INTO doctors (user_id, specialty, phone)
      VALUES ($1, $2, $3) RETURNING id;
    `;
        const { rows } = await db.query(query, [userId, specialty, phone]);
        return rows[0];
    }
}

module.exports = UserModel;
