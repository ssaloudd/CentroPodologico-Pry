import Link from 'next/link';
import PodologasList from '../components/PodologasList'; // Importamos el nuevo componente
import { Podologa } from '../types';

/**
 * Función para obtener los datos del backend.
 */
async function getPodologas(): Promise<Podologa[]> {
  try {
    const res = await fetch('http://localhost:5000/api/podologas', {
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error('Falló la carga de datos');
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

/**
 * Esta es tu página principal (Sigue siendo un Server Component)
 */
export default async function Page() {
  const podologas = await getPodologas();

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50">
      <h1 className="text-4xl font-bold text-blue-800 mb-8">
        Centro Podológico
      </h1>

      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-700">
            Nuestro Equipo de Podólogas
          </h2>
          <Link
            href="/podologas/crear"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Agregar Nueva
          </Link>
        </div>

        <PodologasList podologasIniciales={podologas} />

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-blue-600 hover:underline">
            Volver al Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}