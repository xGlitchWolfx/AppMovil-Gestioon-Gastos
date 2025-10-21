import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';

import { useAppContext } from '@/context/AppContext';
import { PARTICIPANTES_QUEMADOS, Persona, Gasto } from '@/types/types';

export default function NuevoGastoModal() {
  const { addGasto } = useAppContext();

  const [descripcion, setDescripcion] = useState('');
  const [monto, setMonto] = useState('');
  const [pagador, setPagador] = useState<Persona | ''>('');
  const [imagen, setImagen] = useState<string | null>(null);
  const [error, setError] = useState('');

  // 📸 Tomar foto del recibo
  const tomarFoto = async () => {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert('Permiso requerido', 'Habilita la cámara para tomar el recibo.');
      return;
    }
    const res = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });
    if (!res.canceled) setImagen(res.assets[0].uri);
  };

  // 💾 Guardar gasto con validaciones
  const guardar = async () => {
    setError('');

    if (!descripcion.trim() || !monto || !pagador) {
      setError('Todos los campos son obligatorios.');
      Alert.alert('Campos incompletos', 'Descripción, monto y pagador son obligatorios.');
      return;
    }

    // Solo letras en descripción
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(descripcion.trim())) {
      setError('La descripción solo puede contener letras y espacios.');
      Alert.alert('Descripción inválida', 'La descripción solo puede contener letras y espacios.');
      return;
    }

    // Solo números válidos en monto
    if (isNaN(Number(monto)) || Number(monto) <= 0) {
      setError('El monto debe ser un número válido mayor que 0.');
      Alert.alert('Monto inválido', 'Ingresa solo números válidos en el monto.');
      return;
    }

    // Foto obligatoria
    if (!imagen) {
      setError('Debes incluir una foto del recibo.');
      Alert.alert('Recibo obligatorio', 'Debes adjuntar una foto del recibo.');
      return;
    }

    const nuevo: Gasto = {
      id: Date.now().toString(),
      descripcion: descripcion.trim(),
      monto: parseFloat(monto),
      pagador,
      participantes: PARTICIPANTES_QUEMADOS,
      imagen,
      fecha: new Date().toISOString(),
    };

    await addGasto(nuevo);
    Alert.alert('Éxito', 'Gasto guardado con recibo.');
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Nuevo Gasto</Text>

      {/* Descripción */}
      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Cena con amigos"
        value={descripcion}
        onChangeText={(text) => {
          const soloLetras = text.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
          setDescripcion(soloLetras);
        }}
      />

      {/* Monto */}
      <Text style={styles.label}>Monto</Text>
      <TextInput
        style={styles.input}
        placeholder="$ 0.00"
        keyboardType="numeric"
        value={monto}
        onChangeText={(text) => {
          const soloNumeros = text.replace(/[^0-9.]/g, '');
          setMonto(soloNumeros);
        }}
      />

      {/* Pagador */}
      <Text style={styles.label}>¿Quién pagó?</Text>
      <View style={styles.pickerBox}>
        <Picker selectedValue={pagador} onValueChange={(v) => setPagador(v as Persona)}>
          <Picker.Item label="Seleccionar persona" value="" />
          {PARTICIPANTES_QUEMADOS.map((p) => (
            <Picker.Item key={p} label={p} value={p} />
          ))}
        </Picker>
      </View>

      {/* Participantes */}
      <Text style={styles.label}>Participantes</Text>
      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        {PARTICIPANTES_QUEMADOS.map((p) => (
          <View key={p} style={styles.tag}>
            <Text style={styles.tagText}>{p}</Text>
          </View>
        ))}
      </View>

      {/* Foto */}
      <Text style={styles.label}>Foto del Recibo *</Text>
      {imagen ? (
        <Image source={{ uri: imagen }} style={styles.image} />
      ) : (
        <TouchableOpacity onPress={tomarFoto} style={styles.placeholder}>
          <Text style={{ color: '#4B5563' }}>📸 Tomar Foto del Recibo</Text>
        </TouchableOpacity>
      )}

      {/* Botón guardar */}
      <TouchableOpacity style={styles.btn} onPress={guardar}>
        <Text style={styles.btnText}>Guardar Gasto con Recibo</Text>
      </TouchableOpacity>

      {/* Mensaje de error visual */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Text style={styles.note}>Todos los gastos deben incluir foto del recibo</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4B6BFB',
    marginBottom: 16,
    textAlign: 'center',
  },
  label: { fontWeight: 'bold', marginBottom: 6, color: '#111827' },
  input: {
    borderWidth: 1,
    borderColor: '#E5EAF0',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#FAFAFA',
  },
  pickerBox: { borderWidth: 1, borderColor: '#E5EAF0', borderRadius: 8, marginBottom: 12 },
  tag: {
    backgroundColor: '#E6EEFF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
  },
  tagText: { color: '#4B6BFB', fontWeight: 'bold' },
  image: { width: '100%', height: 180, borderRadius: 10, marginBottom: 12 },
  placeholder: {
    height: 180,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E5EAF0',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  btn: {
    backgroundColor: '#4B6BFB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  errorText: {
    color: '#EF4444',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: 'bold',
  },
  note: { textAlign: 'center', marginTop: 10, color: '#6B7280' },
});
