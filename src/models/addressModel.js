import { getDbConnection } from '../config/database.js';

export async function initializeAddressTable() {
  const db = await getDbConnection();
  
  await db.exec(`
    CREATE TABLE IF NOT EXISTS enderecos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rua TEXT NOT NULL,
      numero TEXT NOT NULL,
      bairro TEXT NOT NULL,
      cidade TEXT NOT NULL,
      estado TEXT NOT NULL
    )
  `);
  
  console.log('Modelo de Endereço verificado/criado com sucesso.');
}