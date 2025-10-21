import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAppContext } from '../../context/AppContext';
import { Gasto } from '../../types/types';

export default function Recibos() {
  const { gastos } = useAppContext();
  const [sel, setSel] = useState<Gasto | null>(null);

  return (
    <View style={styles.container}>
      {/* ENCABEZADO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Galería de Recibos</Text>
        <Text style={styles.headerSubtitle}>
          {gastos.length} recibos registrados
        </Text>
      </View>

      {/* INFO BOX */}
      <View style={styles.infoBox}>
        <FontAwesome5 name="camera" size={18} color="#4B6BFB" />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.infoTitle}>Recibos Verificados</Text>
          <Text style={styles.infoSubtitle}>
            Todos los gastos incluyen foto del recibo para mayor control
          </Text>
        </View>
      </View>

      {/* GALERÍA */}
      <FlatList
        data={gastos}
        numColumns={2}
        keyExtractor={(g) => g.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => setSel(item)}
            activeOpacity={0.8}
          >
            <View style={styles.receiptIconBox}>
              <FontAwesome5 name="receipt" size={40} color="#C0A9FF" />
              <FontAwesome5
                name="search-plus"
                size={14}
                color="#888"
                style={styles.zoomIcon}
              />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {item.descripcion}
              </Text>
              <Text style={styles.cardDate}>
                {new Date(item.fecha).toLocaleDateString('es-ES', {
                  day: '2-digit',
                  month: 'short',
                })}
              </Text>
              <Text style={styles.cardMonto}>${item.monto.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.noData}>No hay recibos registrados.</Text>
        }
      />

      {/* CONTADOR */}
      <View style={styles.counterBox}>
        <Text style={styles.counterNumber}>{gastos.length}</Text>
        <Text style={styles.counterLabel}>Total Recibos</Text>
      </View>

      {/* MODAL DE IMAGEN */}
      <Modal visible={!!sel} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            {sel && (
              <>
                <Image source={{ uri: sel.imagen }} style={styles.bigImg} />
                <Text style={styles.modalTitle}>{sel.descripcion}</Text>
                <Text style={styles.modalText}>
                  Pagado por {sel.pagador} — ${sel.monto.toFixed(2)}
                </Text>
                <Text style={styles.modalText}>
                  Fecha:{' '}
                  {new Date(sel.fecha).toLocaleDateString('es-ES', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => setSel(null)}
                >
                  <Text style={styles.closeText}>Cerrar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

// 🧾 ESTILOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  header: {
    backgroundColor: '#FF7A00',
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#FFE9CC',
    marginTop: 4,
  },
  infoBox: {
    backgroundColor: '#F0F5FF',
    borderWidth: 1,
    borderColor: '#D9E4FF',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 12,
  },
  infoTitle: {
    color: '#4B6BFB',
    fontWeight: 'bold',
  },
  infoSubtitle: {
    color: '#555',
    fontSize: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 8,
    paddingBottom: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  receiptIconBox: {
    width: '100%',
    height: 100,
    backgroundColor: '#F3F1FF',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  zoomIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  cardInfo: {
    paddingHorizontal: 10,
    paddingTop: 6,
    alignItems: 'center',
  },
  cardTitle: {
    fontWeight: 'bold',
    color: '#222',
    fontSize: 14,
  },
  cardDate: {
    color: '#666',
    fontSize: 12,
  },
  cardMonto: {
    color: '#4B6BFB',
    fontWeight: 'bold',
    marginTop: 2,
  },
  counterBox: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 20,
    elevation: 2,
  },
  counterNumber: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#333',
  },
  counterLabel: {
    color: '#888',
    fontSize: 13,
  },
  noData: {
    textAlign: 'center',
    color: '#777',
    marginTop: 30,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    width: '90%',
    alignItems: 'center',
  },
  bigImg: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    marginBottom: 12,
  },
  modalTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 6,
  },
  modalText: {
    color: '#444',
  },
  closeBtn: {
    backgroundColor: '#4B6BFB',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 12,
  },
  closeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
