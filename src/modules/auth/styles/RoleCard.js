import { StyleSheet } from 'react-native';

// Estilos de la tarjeta de rol
export default StyleSheet.create({
  roleCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 8,
    borderWidth: 1.5,
    borderRadius: 16,
  },
  roleTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 8,
  },
  roleSubtitle: {
    fontSize: 11,
    marginTop: 2,
    textAlign: 'center',
  },
});
