// client/app/pacientes/crear/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Genero } from '../../types'; // Importamos el tipo Genero

export default function CrearPacientePage() {
  const router = useRouter();

  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [cedula, setCedula] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [email, setEmail] = useState('');
  const [fechaNac, setFechaNac] = useState('');
  const [genero, setGenero] = useState<Genero>('femenino');
  
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!nombres || !apellidos || !cedula || !email || !fechaNac || !genero) {
      setError('Por favor, completa todos los campos obligatorios.');
      return;
    }
    
    const fechaNacISO = new Date(fechaNac).toISOString();

    try {
      const res = await fetch('http://localhost:5000/api/pacientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombres_pac: nombres,
          apellidos_pac: apellidos,
          cedula_pac: cedula,
          telefono_pac: telefono,
          direccion_pac: direccion, // (Descomenta si lo usas)
          email_pac: email,
          fechaNac_pac: fechaNacISO,
          genero_pac: genero,
        }),
      });

      if (res.ok) {
        router.push('/pacientes'); 
      } else {
        const data = await res.json();
        setError(data.error || 'Ocurrió un error al crear el paciente.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor.');
    }
  };

  const inputStyle = "w-full p-2 border border-gray-300 text-gray-700 rounded-md";

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50">
      <h1 className="text-4xl font-bold text-green-800 mb-8">
        Registrar Nuevo Paciente
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white p-8 rounded-lg shadow-md space-y-4"
      >
        {/* (Campos de nombres, apellidos, cedula, email, telefono) */}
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
          <label htmlFor="telefono" className="block text-sm font-medium text-gray-700">Teléfono*</label>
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
          <Link href="/pacientes" className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">
            Cancelar
          </Link>
          <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Guardar
          </button>
        </div>
      </form>
    </main>
  );
}