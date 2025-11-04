'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Paciente } from '../types'; // Importamos el tipo

interface PacientesListProps {
  pacientesIniciales: Paciente[];
}

export default function PacientesList({
  pacientesIniciales,
}: PacientesListProps) {
  const [pacientes, setPacientes] = useState(pacientesIniciales);

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este paciente?')) {
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/pacientes/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setPacientes(pacientes.filter((p) => p.id_pac !== id));
        alert('Paciente eliminado con éxito');
      } else {
        alert('Error al eliminar el paciente');
      }
    } catch (error) {
      console.error(error);
      alert('Error de conexión al eliminar');
    }
  };

  return (
    <div className="space-y-4">
      {pacientes.length > 0 ? (
        pacientes.map((paciente) => (
          <div
            key={paciente.id_pac}
            className="p-5 bg-white rounded-lg shadow-md border border-gray-200"
          >
            <div className="flex justify-between items-start">
            
              <div>
                <h3 className="text-xl font-bold text-green-600">
                  {paciente.nombres_pac} {paciente.apellidos_pac}
                </h3>
                <p className="text-gray-600">Cédula: {paciente.cedula_pac}</p>
                <p className="text-gray-600">Email: {paciente.email_pac}</p>
                <p className="text-gray-600 capitalize">
                  Género: {paciente.genero_pac}
                </p>
              </div>

              <div className="flex gap-2">
                <Link
                  href={`/pacientes/editar/${paciente.id_pac}`}
                  className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors text-sm"
                >
                  Editar
                </Link>
                <button
                  onClick={() => handleDelete(paciente.id_pac)}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">
          No hay pacientes registrados.
        </p>
      )}
    </div>
  );
}