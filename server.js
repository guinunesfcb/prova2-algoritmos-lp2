import express from 'express';
import addressRoutes from './src/routes/addressRoutes.js';
import { initializeAddressTable } from './src/models/addressModel.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/enderecos', addressRoutes);

const startServer = async () => {
  try {
    await initializeAddressTable();
    
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);
  }
};

startServer();