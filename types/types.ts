export type Persona = 'Juan' | 'María' | 'Pedro';

export interface Gasto {
  id: string;
  descripcion: string;
  monto: number;
  pagador: Persona;
  participantes: Persona[];
  imagen: string;   // uri del recibo
  fecha: string;    // ISO
}

export interface AppContextType {
  gastos: Gasto[];
  addGasto: (gasto: Gasto) => Promise<void>;
  cargando: boolean;
}

export const PARTICIPANTES_QUEMADOS: Persona[] = ['Juan', 'María', 'Pedro'];
