import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAppContext } from '../../context/AppContext';
import { useBalances } from '../../hooks/useBalances';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export default function Reporte() {
  const { gastos } = useAppContext();
  const { totales, promedio, deudas } = useBalances(gastos);

  // Calcular totales generales
  const totalGasto = totales.Juan + totales.María + totales.Pedro;
  const promedioDia = totalGasto / 15; // Ejemplo: 15 días

  // ✅ Generar PDF con formato visual
  const generarPDF = async () => {
    const fecha = new Date().toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric',
    });

    const html = `
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 40px;
            color: #333;
          }
          h1 {
            background-color: #7B5BFE;
            color: white;
            padding: 16px;
            border-radius: 8px;
            text-align: center;
          }
          h2 {
            color: #7B5BFE;
            margin-top: 24px;
            border-bottom: 2px solid #EEE;
            padding-bottom: 6px;
          }
          .summary {
            display: flex;
            justify-content: space-between;
            background-color: #F2F1FF;
            padding: 16px;
            border-radius: 10px;
            margin-top: 12px;
          }
          .summary div {
            flex: 1;
            text-align: center;
          }
          .summary h3 {
            margin: 4px 0;
            color: #333;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
          }
          th, td {
            padding: 10px;
            text-align: left;
            border-bottom: 1px solid #E0E0E0;
          }
          th {
            background-color: #EFEAFE;
            color: #4B3FBF;
          }
          tr:nth-child(even) {
            background-color: #F9F9F9;
          }
          .balances {
            margin-top: 20px;
            padding: 16px;
            background-color: #E8F5E9;
            border-radius: 8px;
          }
          .balances p {
            margin: 6px 0;
          }
          .footer {
            text-align: center;
            color: #777;
            margin-top: 40px;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <h1>Reporte Mensual - ${fecha}</h1>

        <div class="summary">
          <div>
            <h3>Total Gastos</h3>
            <p><b>$${totalGasto.toFixed(2)}</b></p>
          </div>
          <div>
            <h3>Promedio por persona</h3>
            <p><b>$${promedio.toFixed(2)}</b></p>
          </div>
        </div>

        <h2>Detalle de Gastos</h2>
        <table>
          <tr>
            <th>Descripción</th>
            <th>Pagador</th>
            <th>Monto</th>
            <th>Fecha</th>
          </tr>
          ${gastos
            .map(
              (g) => `
            <tr>
              <td>${g.descripcion}</td>
              <td>${g.pagador}</td>
              <td>$${g.monto.toFixed(2)}</td>
              <td>${new Date(g.fecha).toLocaleDateString('es-ES')}</td>
            </tr>`
            )
            .join('')}
        </table>

        <div class="balances">
          <h2>Balances (Quién debe a quién)</h2>
          ${
            deudas.length
              ? deudas
                  .map(
                    (d) =>
                      `<p>💸 <b>${d.from}</b> debe a <b>${d.to}</b>: $${d.amount.toFixed(
                        2
                      )}</p>`
                  )
                  .join('')
              : '<p>No hay deudas pendientes 🎉</p>'
          }
        </div>

        <div class="footer">
          <p>Generado automáticamente por la App de Gestión de Gastos — ${new Date().toLocaleString()}</p>
        </div>
      </body>
    </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  return (
    <ScrollView style={styles.container}>
      {/* ENCABEZADO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reporte Mensual</Text>
        <Text style={styles.headerSubtitle}>Octubre 2025</Text>
      </View>

      {/* RESUMEN */}
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Total Gastos</Text>
          <Text style={styles.cardValue}>${totalGasto.toFixed(2)}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Promedio/día</Text>
          <Text style={styles.cardValue}>${promedioDia.toFixed(2)}</Text>
        </View>
      </View>

      {/* GASTOS POR CATEGORÍA */}
      <View style={styles.whiteCard}>
        <Text style={styles.sectionTitle}>Gastos por Categoría</Text>

        <View style={styles.categoryRow}>
          <Text style={styles.categoryName}>Comida</Text>
          <Text style={styles.categoryValue}>$280</Text>
        </View>
        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressBar,
              { width: '70%', backgroundColor: '#4B6BFB' },
            ]}
          />
        </View>

        <View style={styles.categoryRow}>
          <Text style={styles.categoryName}>Restaurantes</Text>
          <Text style={styles.categoryValue}>$150</Text>
        </View>
        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressBar,
              { width: '40%', backgroundColor: '#A463F2' },
            ]}
          />
        </View>

        <View style={styles.categoryRow}>
          <Text style={styles.categoryName}>Transporte</Text>
          <Text style={styles.categoryValue}>$45</Text>
        </View>
        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressBar,
              { width: '20%', backgroundColor: '#F77A40' },
            ]}
          />
        </View>
      </View>

      {/* PERÍODO DEL REPORTE */}
      <View style={styles.whiteCard}>
        <View style={styles.rowTitle}>
          <FontAwesome5 name="calendar-alt" size={16} color="#4B6BFB" />
          <Text style={styles.sectionTitle}>  Período del Reporte</Text>
        </View>

      <View style={styles.datesRow}>
        <View style={styles.dateBox}>
          <Text style={styles.dateText}>01/10/2025</Text>
          <FontAwesome5 name="calendar" size={14} color="#777" />
        </View>
        <View style={styles.dateBox}>
          <Text style={styles.dateText}>17/10/2025</Text>
          <FontAwesome5 name="calendar" size={14} color="#777" />
        </View>
      </View>
      </View>

      {/* BOTONES */}
      <TouchableOpacity style={styles.btnPrimary} onPress={generarPDF}>
        <FontAwesome5 name="download" color="#fff" size={16} />
        <Text style={styles.btnPrimaryText}>  Generar PDF</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnOutline}>
        <Text style={styles.btnOutlineText}>Compartir Reporte</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// 🎨 ESTILOS
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: {
    backgroundColor: '#7B5BFE',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#E0D4FF', fontSize: 14, marginTop: 4 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginHorizontal: 6,
    elevation: 2,
  },
  cardLabel: { color: '#777', fontSize: 14 },
  cardValue: { fontWeight: 'bold', fontSize: 22, color: '#1E1E1E' },
  whiteCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 16,
    elevation: 2,
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
    color: '#1E1E1E',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  categoryName: { color: '#333' },
  categoryValue: { fontWeight: 'bold', color: '#333' },
  progressBackground: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 10,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  rowTitle: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  datesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5EAF0',
    padding: 10,
    width: '48%',
  },
  dateText: { color: '#333' },
  btnPrimary: {
    backgroundColor: '#7B5BFE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  btnPrimaryText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnOutline: {
    borderWidth: 1.5,
    borderColor: '#7B5BFE',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 30,
  },
  btnOutlineText: {
    color: '#7B5BFE',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
