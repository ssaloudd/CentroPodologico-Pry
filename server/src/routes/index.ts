// server/src/routes/index.ts
import { Router } from 'express';
import podologasRouter from './podologas.routes';
import pacientesRouter from './pacientes.routes';

const router = Router();

// Aquí definimos los prefijos de la API
router.use('/podologas', podologasRouter);
router.use('/pacientes', pacientesRouter);

export default router;