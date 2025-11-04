'use client';

import { useState } from 'react';
import Link from 'next/link'; // Importa Link para el botón de editar
import { Podologa } from '../types';

interface PodologasListProps {
  podologasIniciales: Podologa[];
}

export default function PodologasList({
  podologasIniciales,
}: PodologasListProps) {
  const [podologas, setPodologas] = useState(podologasIniciales);

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta podóloga?')) {
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/podologas/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setPodologas(podologas.filter((p) => p.id_pod !== id));
        alert('Podóloga eliminada con éxito');
      } else {
        alert('Error al eliminar la podóloga');
      }
    } catch (error) {
      console.error(error);
      alert('Error de conexión al eliminar');
    }
  };

  return (
    <div className="space-y-4">
      {podologas.length > 0 ? (
        podologas.map((podologa) => (
          <div
            key={podologa.id_pod}
            className="p-5 bg-white rounded-lg shadow-md border border-gray-200"
          >
            <div className="flex justify-between items-start">
              {/* Información de la podóloga */}
              <div>
                <h3 className="text-xl font-bold text-blue-600">
                  {podologa.nombres_pod} {podologa.apellidos_pod}
                </h3>
                <p className="text-gray-600">Cédula: {podologa.cedula_pod}</p>
                <p className="text-gray-600">Email: {podologa.email_pod}</p>
                {/* 2. Mostrar el género (con capitalización) */}
                <p className="text-gray-600 capitalize">
                  Género: {podologa.genero_pod}
                </p>
              </div>

              {/* 3. Botones de Acción (Editar y Eliminar) */}
              <div className="flex gap-2">
                <Link
                  href={`/podologas/editar/${podologa.id_pod}`}
                  className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors text-sm"
                >
                  Editar
                </Link>
                <button
                  onClick={() => handleDelete(podologa.id_pod)}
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
          No hay podólogas registradas.
        </p>
      )}
    </div>
  );
}