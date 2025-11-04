// server/src/server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import apiRoutes from './routes'; // 1. ¡Importa tu router principal!

const app = express();
const PORT = 5000;

// --- Middlewares ---
app.use(cors());
app.use(express.json());

// --- Rutas de la API ---
// 2. Usa el router principal bajo el prefijo '/api'
app.use('/api', apiRoutes);

// Ruta de bienvenida (opcional, puedes mantenerla)
app.get('/', (req: Request, res: Response) => {
  res.status(200).send('¡Servidor de Express funcionando!');
});

// --- Iniciar Servidor ---
app.listen(PORT, () => {
  console.log(`Server corriendo en http://localhost:${PORT}`);
});