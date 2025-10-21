import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAppContext } from '../../context/AppContext';
import { useBalances } from '../../hooks/useBalances';

export default function BalanceScreen() {
  const { gastos, cargando } = useAppContext();
  const { totales, promedio, deudas } = useBalances(gastos);

  if (cargando) return <Text style={styles.loading}>Cargando...</Text>;

  return (
    <ScrollView style={styles.container}>
      {/* ENCABEZADO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Balance de Cuentas</Text>
        <Text style={styles.headerSubtitle}>¿Quién debe a quién?</Text>
      </View>

      {/* RESUMEN DE DEUDAS */}
      <View style={styles.card}>
        <View style={styles.rowTitle}>
          <FontAwesome5 name="dollar-sign" size={18} color="#4CAF50" />
          <Text style={styles.cardTitle}>  Resumen de Deudas</Text>
        </View>

        {deudas.length === 0 ? (
          <Text style={styles.noDebt}>No hay deudas pendientes 🎉</Text>
        ) : (
          deudas.map((d, idx) => (
            <View key={idx} style={styles.debtRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{d.from.charAt(0)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.debtText}>
                  <Text style={styles.bold}>{d.from}</Text> debe a{' '}
                  <Text style={styles.bold}>{d.to}</Text>
                </Text>
              </View>
              <Text style={styles.amount}>${d.amount.toFixed(2)}</Text>
              <TouchableOpacity>
                <Text style={styles.paidText}>Marcar pagado</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      {/* ALGORITMO DE DIVISIÓN */}
      <View style={styles.cardGreen}>
        <Text style={styles.cardTitleGreen}>Algoritmo de División</Text>
        <Text style={styles.cardSub}>Método: Simplificación de deudas</Text>

        <View style={styles.divisionBox}>
          <Text>
            <Text style={styles.bold}>Juan</Text> gastó: ${totales.Juan.toFixed(2)}
          </Text>
          <Text>
            <Text style={styles.bold}>María</Text> gastó: ${totales.María.toFixed(2)}
          </Text>
          <Text>
            <Text style={styles.bold}>Pedro</Text> gastó: ${totales.Pedro.toFixed(2)}
          </Text>
          <Text style={styles.promedio}>
            Promedio por persona: ${promedio.toFixed(2)}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  loading: { textAlign: 'center', marginTop: 30, fontSize: 16 },
  header: {
    backgroundColor: '#7B5BFE',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#E0D4FF',
    marginTop: 4,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 14,
    padding: 16,
    elevation: 3,
  },
  rowTitle: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cardTitle: { fontWeight: 'bold', fontSize: 16, color: '#1E1E1E' },
  noDebt: { color: '#777', marginTop: 6 },
  debtRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFE5E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: { color: '#E57373', fontWeight: 'bold', fontSize: 15 },
  debtText: { fontSize: 14, color: '#333' },
  amount: { color: '#E53935', fontWeight: 'bold', marginRight: 10, fontSize: 15 },
  paidText: { color: '#4B6BFB', fontWeight: 'bold', fontSize: 13 },
  bold: { fontWeight: 'bold' },
  cardGreen: {
    backgroundColor: '#E8F5E9',
    marginHorizontal: 16,
    marginVertical: 20,
    borderRadius: 14,
    padding: 16,
  },
  cardTitleGreen: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  cardSub: { color: '#4B6BFB', marginBottom: 8 },
  divisionBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#DDEEDD',
  },
  promedio: { marginTop: 10, fontWeight: 'bold' },
});
