import { getDbConnection } from '../config/database.js';

export const addressRepository = {
  async create(addressData) {
    const db = await getDbConnection();
    const { rua, numero, bairro, cidade, estado } = addressData;
    
    const result = await db.run(
      `INSERT INTO enderecos (rua, numero, bairro, cidade, estado) VALUES (?, ?, ?, ?, ?)`,
      [rua, numero, bairro, cidade, estado]
    );
    
    return { id: result.lastID, ...addressData };
  },

  async findAll() {
    const db = await getDbConnection();
    return await db.all('SELECT * FROM enderecos');
  },

  async findById(id) {
    const db = await getDbConnection();
    return await db.get('SELECT * FROM enderecos WHERE id = ?', [id]);
  },

  async update(id, addressData) {
    const db = await getDbConnection();
    const { rua, numero, bairro, cidade, estado } = addressData;

    const result = await db.run(
      `UPDATE enderecos SET rua = ?, numero = ?, bairro = ?, cidade = ?, estado = ? WHERE id = ?`,
      [rua, numero, bairro, cidade, estado, id]
    );

    return result.changes > 0;
  },

  async delete(id) {
    const db = await getDbConnection();
    const result = await db.run('DELETE FROM enderecos WHERE id = ?', [id]);
    return result.changes > 0;
  }
};