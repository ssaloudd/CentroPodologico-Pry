// client/app/page.tsx
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50">
      <h1 className="text-4xl font-bold text-blue-800 mb-8">
        Dashboard - Centro Podológico
      </h1>
      <p className="mb-6 text-blue-700">Centro Podológico OXIPIE</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {/* Card para ir a Podólogas */}
        <Link
          href="/podologas"
          className="p-6 bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-2xl font-semibold text-blue-700 mb-2">
            Gestión de Podólogas
          </h2>
          <p className="text-gray-600">
            Ver, crear, editar y eliminar personal.
          </p>
        </Link>

        {/* Card para ir a Pacientes (ACTUALIZADO) */}
        <Link
          href="/pacientes"
          className="p-6 bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-2xl font-semibold text-green-700 mb-2">
            Gestión de Pacientes
          </h2>
          <p className="text-gray-600">
            Ver, crear, editar y eliminar pacientes.
          </p>
        </Link>
      </div>
    </main>
  );
}