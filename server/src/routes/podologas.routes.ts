import { Router, Request, Response } from 'express';
import prisma from '../db'; // 1. Importa la instancia de Prisma
import { Genero } from '@prisma/client';

const router = Router(); // 2. Crea un router

// ----------------------------------------------------------------
// CREATE (Crear una nueva podóloga)
// POST /api/podologas
// ----------------------------------------------------------------
router.post('/', async (req: Request, res: Response) => { // 3. Fíjate: app.post -> router.post
  const {                                                 // 4. Fíjate: '/api/podologas' -> '/'
    nombres_pod,
    apellidos_pod,
    cedula_pod,
    telefono_pod,
    direccion_pod,
    email_pod,
    fechaNac_pod,
    genero_pod,
  } = req.body;

  try {
    const nuevaPodologa = await prisma.podologas.create({
      data: {
        nombres_pod,
        apellidos_pod,
        cedula_pod,
        telefono_pod,
        direccion_pod,
        email_pod,
        fechaNac_pod: new Date(fechaNac_pod),
        genero_pod: genero_pod as Genero,
      },
    });
    res.status(201).json(nuevaPodologa);
  } catch (error) {
    console.error('Error al crear podóloga:', error);
    res.status(500).json({ error: 'No se pudo crear la podóloga' });
  }
});

// ----------------------------------------------------------------
// READ (Obtener todas las podólogas)
// GET /api/podologas
// ----------------------------------------------------------------
router.get('/', async (req: Request, res: Response) => {
  try {
    const podologas = await prisma.podologas.findMany();
    res.status(200).json(podologas);
  } catch (error) {
    console.error('Error al obtener podólogas:', error);
    res.status(500).json({ error: 'No se pudieron obtener las podólogas' });
  }
});

// ----------------------------------------------------------------
// READ (Obtener UNA podóloga por ID)
// GET /api/podologas/:id
// ----------------------------------------------------------------
router.get('/:id', async (req: Request, res: Response) => { // Fíjate: '/api/podologas/:id' -> '/:id'
  const { id } = req.params;
  try {
    const podologa = await prisma.podologas.findUnique({
      where: { id_pod: parseInt(id) },
    });

    if (podologa) {
      res.status(200).json(podologa);
    } else {
      res.status(404).json({ error: 'Podóloga no encontrada' });
    }
  } catch (error) {
    console.error('Error al obtener podóloga:', error);
    res.status(500).json({ error: 'No se pudo obtener la podóloga' });
  }
});

// ----------------------------------------------------------------
// UPDATE (Actualizar una podóloga por ID)
// PUT /api/podologas/:id
// ----------------------------------------------------------------
router.put('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    nombres_pod,
    apellidos_pod,
    cedula_pod,
    telefono_pod,
    direccion_pod,
    email_pod,
    fechaNac_pod,
    genero_pod,
  } = req.body;

  try {
    const podologaActualizada = await prisma.podologas.update({
      where: { id_pod: parseInt(id) },
      data: {
        nombres_pod,
        apellidos_pod,
        cedula_pod,
        telefono_pod,
        direccion_pod,
        email_pod,
        ...(fechaNac_pod && { fechaNac_pod: new Date(fechaNac_pod) }),
        genero_pod: genero_pod as Genero,
      },
    });
    res.status(200).json(podologaActualizada);
  } catch (error) {
    console.error('Error al actualizar podóloga:', error);
    res.status(500).json({ error: 'No se pudo actualizar la podóloga' });
  }
});

// ----------------------------------------------------------------
// DELETE (Eliminar una podóloga por ID)
// DELETE /api/podologas/:id
// ----------------------------------------------------------------
router.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.podologas.delete({
      where: { id_pod: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    console.error('Error al eliminar podóloga:', error);
    res.status(500).json({ error: 'No se pudo eliminar la podóloga' });
  }
});

export default router; // 5. Exporta el router