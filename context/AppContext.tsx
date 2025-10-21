import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Gasto, AppContextType } from '../types/types';

const defaultContext: AppContextType = {
  gastos: [],
  addGasto: async () => {},
  cargando: true,
};

export const AppContext = createContext<AppContextType>(defaultContext);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await AsyncStorage.getItem('gastos');
        if (data) {
          const parsed = JSON.parse(data);
          setGastos(parsed);
          console.log('✅ Gastos cargados:', parsed);
        }
      } catch (e) {
        console.error('Error al cargar gastos', e);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const addGasto = async (gasto: Gasto) => {
    try {
      const nuevos = [...gastos, gasto];
      setGastos(nuevos);
      await AsyncStorage.setItem('gastos', JSON.stringify(nuevos));
      console.log('💾 Guardado en AsyncStorage:', nuevos);
    } catch (e) {
      console.error('Error guardando gasto', e);
    }
  };

  return (
    <AppContext.Provider value={{ gastos, addGasto, cargando }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
