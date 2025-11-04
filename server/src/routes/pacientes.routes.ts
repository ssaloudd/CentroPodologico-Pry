import { Router, Request, Response } from 'express';
import prisma from '../db';
import { Genero } from '@prisma/client';

const router = Router();

// ----------------------------------------------------------------
// CREATE (Crear un nuevo paciente)
// POST /api/pacientes
// ----------------------------------------------------------------
router.post('/', async (req: Request, res: Response) => {
  const {
    nombres_pac,
    apellidos_pac,
    cedula_pac,
    telefono_pac,
    direccion_pac,
    email_pac,
    fechaNac_pac,
    genero_pac,
  } = req.body;

  try {
    const nuevoPaciente = await prisma.pacientes.create({
      data: {
        nombres_pac,
        apellidos_pac,
        cedula_pac,
        telefono_pac,
        direccion_pac,
        email_pac,
        fechaNac_pac: new Date(fechaNac_pac),
        genero_pac: genero_pac as Genero,
      },
    });
    res.status(201).json(nuevoPaciente);
  } catch (error) {
    console.error('Error al crear paciente:', error);
    res.status(500).json({ error: 'No se pudo crear el paciente' });
  }
});

// ----------------------------------------------------------------
// READ (Obtener todos los pacientes)
// GET /api/pacientes
// ----------------------------------------------------------------
router.get('/', async (req: Request, res: Response) => {
  try {
    const pacientes = await prisma.pacientes.findMany();
    res.status(200).json(pacientes);
  } catch (error) {
    console.error('Error al obtener pacientes:', error);
    res.status(500).json({ error: 'No se pudieron obtener los pacientes' });
  }
});

// ----------------------------------------------------------------
// READ (Obtener UN paciente por ID)
// GET /api/pacientes/:id
// ----------------------------------------------------------------
router.get('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const paciente = await prisma.pacientes.findUnique({
      where: { id_pac: parseInt(id) },
    });

    if (paciente) {
      res.status(200).json(paciente);
    } else {
      res.status(404).json({ error: 'Paciente no encontrado' });
    }
  } catch (error) {
    console.error('Error al obtener paciente:', error);
    res.status(500).json({ error: 'No se pudo obtener el paciente' });
  }
});

// ----------------------------------------------------------------
// UPDATE (Actualizar un paciente por ID)
// PUT /api/pacientes/:id
// ----------------------------------------------------------------
router.put('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    nombres_pac,
    apellidos_pac,
    cedula_pac,
    telefono_pac,
    direccion_pac, // Asumo que Pacientes también tiene dirección
    email_pac,
    fechaNac_pac,
    genero_pac,
  } = req.body;

  try {
    const pacienteActualizado = await prisma.pacientes.update({
      where: { id_pac: parseInt(id) },
      data: {
        nombres_pac,
        apellidos_pac,
        cedula_pac,
        telefono_pac,
        direccion_pac: direccion_pac || '',
        email_pac,
        ...(fechaNac_pac && { fechaNac_pac: new Date(fechaNac_pac) }),
        genero_pac: genero_pac as Genero,
      },
    });
    res.status(200).json(pacienteActualizado);
  } catch (error) {
    console.error('Error al actualizar paciente:', error);
    res.status(500).json({ error: 'No se pudo actualizar el paciente' });
  }
});

// ----------------------------------------------------------------
// DELETE (Eliminar un paciente por ID)
// DELETE /api/pacientes/:id
// ----------------------------------------------------------------
router.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.pacientes.delete({
      where: { id_pac: parseInt(id) },
    });
    res.status(204).send(); // 204 = No Content
  } catch (error) {
    console.error('Error al eliminar paciente:', error);
    res.status(500).json({ error: 'No se pudo eliminar el paciente' });
  }
});

// ... (AGREGA AQUÍ EL CREATE, READ BY ID, UPDATE Y DELETE de Pacientes)...
// (Asegúrate de cambiar 'app.' por 'router.' y las rutas base a '/' o '/:id')

export default router;