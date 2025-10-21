import { Gasto, Persona } from '../types/types';

export type ParDeuda = {
    diferencia(diferencia: any): unknown; from: Persona; to: Persona; amount: number 
};

export const useBalances = (gastos: Gasto[]) => {
  // 12) Suma por persona
  const totales: Record<Persona, number> = { Juan: 0, María: 0, Pedro: 0 };
  gastos.forEach(g => { totales[g.pagador] += g.monto; });

  // 13) Promedio
  const promedio = (totales.Juan + totales.María + totales.Pedro) / 3;

  // Netos: (positivo = debe recibir, negativo = debe pagar)
  const netos: Record<Persona, number> = {
    Juan: +(totales.Juan - promedio),
    María: +(totales.María - promedio),
    Pedro: +(totales.Pedro - promedio),
  };

  // 14) Matching de deudas
  const acreedores: { persona: Persona; monto: number }[] = [];
  const deudores: { persona: Persona; monto: number }[] = [];
  (Object.keys(netos) as Persona[]).forEach(p => {
    const v = parseFloat(netos[p].toFixed(2));
    if (v > 0) acreedores.push({ persona: p, monto: v });
    else if (v < 0) deudores.push({ persona: p, monto: -v });
  });

  const deudas: ParDeuda[] = [];
  let i = 0, j = 0;
  while (i < deudores.length && j < acreedores.length) {
    const min = Math.min(deudores[i].monto, acreedores[j].monto);
    deudas.push({
        from: deudores[i].persona, to: acreedores[j].persona, amount: +min.toFixed(2),
        diferencia: function (diferencia: any): unknown {
            throw new Error('Function not implemented.');
        }
    });
    deudores[i].monto = +(deudores[i].monto - min).toFixed(2);
    acreedores[j].monto = +(acreedores[j].monto - min).toFixed(2);
    if (deudores[i].monto === 0) i++;
    if (acreedores[j].monto === 0) j++;
  }

  return { totales, promedio, deudas };
};
