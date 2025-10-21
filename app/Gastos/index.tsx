import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAppContext } from '../../context/AppContext';
import { router } from 'expo-router';

export default function InicioScreen() {
  const { gastos, cargando } = useAppContext();

  const totalGasto = gastos.reduce((sum, g) => sum + g.monto, 0);

  if (cargando) return <Text style={styles.loading}>Cargando...</Text>;

  return (
    <View style={styles.container}>
      {/* ENCABEZADO */}
      <View style={styles.header}>
        <Text style={styles.title}>Gastos Compartidos</Text>
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total gastado</Text>
          <Text style={styles.totalAmount}>${totalGasto.toFixed(2)}</Text>
          <Text style={styles.totalDate}>Octubre 2025</Text>
        </View>
      </View>

      {/* LISTA DE GASTOS */}
      <ScrollView style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Gastos</Text>

        {gastos.map((g) => (
          <View key={g.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{g.descripcion}</Text>
              <Text style={styles.cardMonto}>${g.monto}</Text>
            </View>
            <Text style={styles.cardSub}>Pagado por {g.pagador}</Text>
            <Text style={styles.cardDate}>
              {new Date(g.fecha).toLocaleDateString('es-ES', {
                day: '2-digit',
                month: 'short',
              })}
            </Text>

            <View style={styles.participantes}>
              {g.participantes.map((p) => (
                <View key={p} style={styles.avatar}>
                  <Text style={styles.avatarText}>{p.charAt(0)}</Text>
                </View>
              ))}
            </View>

            <View style={styles.verificado}>
              <FontAwesome5 name="check-circle" size={14} color="#4CAF50" />
              <Text style={styles.verificadoText}> Recibo verificado</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* BOTÓN flotante */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/Regresar')}
      >
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  loading: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
  header: {
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1E1E1E',
  },
  totalBox: {
    backgroundColor: '#4B6BFB',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  totalLabel: {
    color: '#E3E7FD',
    fontSize: 15,
  },
  totalAmount: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
  },
  totalDate: {
    color: '#C7D2FE',
    fontSize: 14,
  },
  listContainer: {
    marginTop: 12,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 10,
    color: '#1E1E1E',
  },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1E1E1E',
  },
  cardMonto: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1E1E1E',
  },
  cardSub: {
    fontSize: 13,
    color: '#666',
  },
  cardDate: {
    fontSize: 13,
    color: '#666',
  },
  participantes: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 4,
  },
  avatar: {
    backgroundColor: '#E6EEFF',
    borderRadius: 50,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  avatarText: {
    color: '#4B6BFB',
    fontWeight: 'bold',
  },
  verificado: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  verificadoText: {
    color: '#4CAF50',
    fontSize: 13,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#4B6BFB',
    width: 55,
    height: 55,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 5,
  },
  fabIcon: {
    color: '#fff',
    fontSize: 32,
    marginBottom: 2,
  },
});
