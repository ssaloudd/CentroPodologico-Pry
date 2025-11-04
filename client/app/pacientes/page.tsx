import Link from 'next/link';
import PacientesList from '../components/PacientesList';
import { Paciente } from '../types';

// Función para obtener los datos del backend
async function getPacientes(): Promise<Paciente[]> {
  try {
    const res = await fetch('http://localhost:5000/api/pacientes', {
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error('Falló la carga de datos de pacientes');
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Esta es tu página de lista de pacientes
export default async function Page() {
  const pacientes = await getPacientes();

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50">
      <h1 className="text-4xl font-bold text-green-800 mb-8">
        Gestión de Pacientes
      </h1>

      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-700">
            Lista de Pacientes
          </h2>
          <Link
            href="/pacientes/crear"
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Agregar Nuevo
          </Link>
        </div>

        {/* Aquí renderizamos el nuevo componente de lista */}
        <PacientesList pacientesIniciales={pacientes} />

        {/* Botón "Volver" */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-blue-600 hover:underline"
          >
            Volver al Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}