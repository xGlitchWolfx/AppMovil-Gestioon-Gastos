import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#4B6BFB', // azul base
  secondary: '#6F42C1', // violeta para balances/reporte
  accent: '#FF7F50',
  background: '#F4F7FE',
  card: '#FFFFFF',
  textDark: '#333333',
  textLight: '#666666',
  success: '#28a745',
  danger: '#dc3545',
  border: '#E5EAF0',
};

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 10,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  text: {
    color: colors.textLight,
    fontSize: 14,
  },
  bold: {
    fontWeight: 'bold',
    color: colors.textDark,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
