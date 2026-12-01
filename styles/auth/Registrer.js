// Archivo: styles/auth/Registrer.js


import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  // ==========================================
  // CONTENEDOR PRINCIPAL
  // ==========================================

  safeArea: {
    flex: 1,
  },

  keyboard: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  mainCard: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(148, 139, 166, 0.25)',
  },

  // ==========================================
  // ENCABEZADO CON IMAGEN
  // ==========================================

  topHeader: {
    height: 310,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },

  headerImage: {
    borderTopLeftRadius: 19,
    borderTopRightRadius: 19,
  },

  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(25, 23, 39, 0.92)',
    borderWidth: 1,
    borderColor: '#8B5CF6',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },

  brandText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  stepBadge: {
    backgroundColor: 'rgba(25, 23, 39, 0.92)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  stepText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  welcomeTextContainer: {
    marginBottom: 0,
  },

  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '800',
    marginBottom: 5,
    maxWidth: 340,
  },

  welcomeSubtitle: {
    color: '#E5E1ED',
    fontSize: 13,
    lineHeight: 20,
    maxWidth: 360,
  },

  // ==========================================
  // CONTENIDO DEL FORMULARIO
  // ==========================================

  cardContainer: {
    paddingHorizontal: 20,
    paddingTop: 2,
    paddingBottom: 20,
  },

  title: {
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 5,
  },

  description: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 15,
  },

  group: {
    marginBottom: 15,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
  },

  // ==========================================
  // TARJETAS DE ROLES
  // ==========================================

  roleList: {
    gap: 11,
  },

  roleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 11,
  },

  roleIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  roleInfo: {
    flex: 1,
  },

  roleHeading: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 7,
    marginBottom: 5,
  },

  roleTitle: {
    fontSize: 14,
    fontWeight: '700',
  },

  roleTag: {
    backgroundColor: 'rgba(139, 92, 246, 0.17)',
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },

  roleTagText: {
    color: '#C4B5FD',
    fontSize: 10,
    fontWeight: '600',
  },

  roleSubtitle: {
    fontSize: 12.5,
    lineHeight: 18,
  },

  // ==========================================
  // BOTONES
  // ==========================================

  continueButton: {
    minHeight: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  helperText: {
    textAlign: 'center',
    fontSize: 10.5,
    lineHeight: 16,
    marginTop: 9,
    paddingHorizontal: 5,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 17,
  },

  backButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // ==========================================
  // INPUTS
  // ==========================================

  inputContainer: {
    minHeight: 51,
    borderWidth: 1,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },

  inputIcon: {
    marginRight: 10,
  },

  inputWithIcon: {
    flex: 1,
    minHeight: 49,
    fontSize: 13,
  },

  // ==========================================
  // CONTRASEÑAS
  // ==========================================

  passwordContainer: {
    minHeight: 51,
    borderWidth: 1,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 10,
  },

  passwordInput: {
    flex: 1,
    minHeight: 49,
    fontSize: 13,
  },

  // ==========================================
  // PICKER
  // ==========================================

  pickerContainer: {
    minHeight: 53,
    borderWidth: 1,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },

  pickerIcon: {
    marginRight: 2,
  },

  picker: {
    flex: 1,
    height: 52,
  },

  // ==========================================
  // ERRORES
  // ==========================================

  inputError: {
    borderColor: '#EF4444',
    borderWidth: 1.3,
  },

  error: {
    color: '#EF4444',
    fontSize: 11,
    marginTop: 5,
  },

  // ==========================================
  // TÉRMINOS Y CONDICIONES
  // ==========================================

  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginTop: 5,
  },

  checkbox: {
    width: 19,
    height: 19,
    borderWidth: 1.5,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },

  termsText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 18,
  },

  // ==========================================
  // SEPARADOR Y FOOTER
  // ==========================================

  divider: {
    height: 1,
    marginTop: 20,
    marginBottom: 15,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },

  footerText: {
    fontSize: 12,
  },

  footerLink: {
    fontSize: 12,
    fontWeight: '700',
  },

});

export default styles;
