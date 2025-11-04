// client/app/types/index.ts

// 1. Define el tipo Genero que coincide con tu Enum de Prisma
export type Genero = 'masculino' | 'femenino' | 'otro';

// 2. Define la interfaz de Podologa (YA DEBERÍAS TENERLO)
export interface Podologa {
  id_pod: number;
  nombres_pod: string;
  apellidos_pod: string;
  cedula_pod: string;
  email_pod: string;
  genero_pod: Genero;
  fechaNac_pod: string;
  telefono_pod: string;
  direccion_pod: string;
}

// 3. AÑADE LA NUEVA INTERFAZ PARA PACIENTE
export interface Paciente {
  id_pac: number;
  nombres_pac: string;
  apellidos_pac: string;
  cedula_pac: string;
  telefono_pac: string;
  email_pac: string;
  fechaNac_pac: string;
  genero_pac: Genero;
  direccion_pac: string;
}