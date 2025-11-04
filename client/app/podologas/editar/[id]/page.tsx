// client/app/podologas/editar/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation'; // useParams para leer el [id] de la URL
import Link from 'next/link';

type Genero = 'masculino' | 'femenino' | 'otro';

// Interfaz para los datos que esperamos del fetch
interface PodologaData {
  id_pod: number;
  nombres_pod: string;
  apellidos_pod: string;
  cedula_pod: string;
  telefono_pod: string;
  direccion_pod: string;
  email_pod: string;
  fechaNac_pod: string; // La API la enviará como string ISO
  genero_pod: Genero;
}

export default function EditarPodologaPage() {
  const router = useRouter();
  const params = useParams(); // Hook para obtener los parámetros de la ruta
  const id = params.id as string; // Obtenemos el 'id' de la URL

  // Estados del formulario (igual que en 'crear')
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [cedula, setCedula] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [email, setEmail] = useState('');
  const [fechaNac, setFechaNac] = useState('');
  const [genero, setGenero] = useState<Genero>('femenino');
  
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Estado de carga

  // --- ¡NUEVO! ---
  // useEffect para cargar los datos de la podóloga cuando la página carga
  useEffect(() => {
    if (id) {
      const fetchPodologa = async () => {
        try {
          setIsLoading(true);
          const res = await fetch(`http://localhost:5000/api/podologas/${id}`);
          if (!res.ok) {
            throw new Error('Podóloga no encontrada');
          }
          const data: PodologaData = await res.json();
          
          // Llenamos el formulario con los datos existentes
          setNombres(data.nombres_pod);
          setApellidos(data.apellidos_pod);
          setCedula(data.cedula_pod);
          setTelefono(data.telefono_pod);
          setDireccion(data.direccion_pod);
          setEmail(data.email_pod);
          // El input tipo 'date' necesita el formato 'YYYY-MM-DD'
          setFechaNac(data.fechaNac_pod.split('T')[0]); 
          setGenero(data.genero_pod);
          
          setIsLoading(false);
        } catch (err) {
          setError('Error al cargar los datos.');
          setIsLoading(false);
        }
      };
      
      fetchPodologa();
    }
  }, [id]); // Se ejecuta cada vez que el 'id' cambia

  // --- ¡NUEVO! ---
  // Función para enviar el formulario (PUT en lugar de POST)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    
    // Formateamos la fecha (el input 'date' no da la zona horaria)
    const fechaNacISO = new Date(fechaNac).toISOString();

    try {
      const res = await fetch(`http://localhost:5000/api/podologas/${id}`, {
        method: 'PUT', // <-- MÉTODO PUT
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombres_pod: nombres,
          apellidos_pod: apellidos,
          cedula_pod: cedula,
          telefono_pod: telefono,
          direccion_pod: direccion,
          email_pod: email,
          fechaNac_pod: fechaNacISO,
          genero_pod: genero,
        }),
      });

      if (res.ok) {
        router.push('/podologas'); // Redirige a la lista
      } else {
        const data = await res.json();
        setError(data.error || 'Ocurrió un error al actualizar.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor.');
    }
  };

  const inputStyle = "w-full p-2 border border-gray-300 text-gray-700 rounded-md";

  if (isLoading) {
    return (
      <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50">
        <h1 className="text-2xl font-bold text-blue-800">Cargando...</h1>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50">
      <h1 className="text-4xl font-bold text-blue-800 mb-8">
        Editar Podóloga
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white p-8 rounded-lg shadow-md space-y-4"
      >
        {/* (Campos idénticos al formulario de 'crear') */}
        <div>
          <label htmlFor="nombres" className="block text-sm font-medium text-gray-700">Nombres*</label>
          <input type="text" id="nombres" value={nombres} onChange={(e) => setNombres(e.target.value)} className={inputStyle} />
        </div>
        <div>
          <label htmlFor="apellidos" className="block text-sm font-medium text-gray-700">Apellidos*</label>
          <input type="text" id="apellidos" value={apellidos} onChange={(e) => setApellidos(e.target.value)} className={inputStyle} />
        </div>
        <div>
          <label htmlFor="cedula" className="block text-sm font-medium text-gray-700">Cédula*</label>
          <input type="text" id="cedula" value={cedula} onChange={(e) => setCedula(e.target.value)} className={inputStyle} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email*</label>
          <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputStyle} />
        </div>
        <div>
          <label htmlFor="telefono" className="block text-sm font-medium text-gray-700">Teléfono</label>
          <input type="tel" id="telefono" value={telefono} onChange={(e) => setTelefono(e.target.value)} className={inputStyle} />
        </div>
        <div>
          <label htmlFor="direccion" className="block text-sm font-medium text-gray-700">Dirección</label>
          <input type="text" id="direccion" value={direccion} onChange={(e) => setDireccion(e.target.value)} className={inputStyle} />
        </div>
        <div>
          <label htmlFor="genero" className="block text-sm font-medium text-gray-700">Género*</label>
          <select id="genero" value={genero} onChange={(e) => setGenero(e.target.value as Genero)} className={inputStyle}>
            <option value="femenino">Femenino</option>
            <option value="masculino">Masculino</option>
            <option value="otro">Otro</option>
          </select>
        </div>
        <div>
          <label htmlFor="fechaNac" className="block text-sm font-medium text-gray-700">Fecha de Nacimiento*</label>
          <input type="date" id="fechaNac" value={fechaNac} onChange={(e) => setFechaNac(e.target.value)} className={inputStyle} />
        </div>
        
        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        <div className="flex justify-end gap-4">
          <Link href="/podologas" className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">
            Cancelar
          </Link>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Actualizar
          </button>
        </div>
      </form>
    </main>
  );
}