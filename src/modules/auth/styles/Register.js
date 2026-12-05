// Archivo: src/modules/auth/styles/Register.js

import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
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
    backgroundColor: '#1E293B',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(196, 181, 253, 0.2)',
    elevation: 8,
  },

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
    justifyContent: 'flex-start',
    zIndex: 2,
  },

  stepBadge: {
    backgroundColor: 'rgba(124, 58, 237, 0.9)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  stepText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  welcomeTextContainer: {
    marginBottom: 0,
    zIndex: 2,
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
    color: '#E2E8F0',
    fontSize: 13,
    lineHeight: 20,
    maxWidth: 360,
  },

  cardContainer: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingTop: 2,
    paddingBottom: 20,
  },

  title: {
    color: '#F8FAFC',
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 5,
  },

  description: {
    color: '#C4B5FD',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 15,
  },

  group: {
    marginBottom: 15,
  },

  label: {
    color: '#C4B5FD',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
  },

  roleList: {
    gap: 11,
  },

  roleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 16,
    padding: 14,
    gap: 11,
  },

  selectedRole: {
    borderColor: '#C4B5FD',
    backgroundColor: 'rgba(124, 58, 237, 0.22)',
  },

  selectedRoleTitle: {
    color: '#FFFFFF',
  },

  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },

  roleIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#7C3AED',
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
    color: '#f8fcf9',
    fontSize: 14,
    fontWeight: '700',
  },

  roleTag: {
    backgroundColor: 'rgba(124, 58, 237, 0.18)',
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
    color: '#C4B5FD',
    fontSize: 12.5,
    lineHeight: 18,
  },

  continueButton: {
    minHeight: 50,
    backgroundColor: '#7C3AED',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 3,
  },

  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  disabledButton: {
    opacity: 0.6,
  },

  helperText: {
    color: '#94A3B8',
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
    color: '#C4B5FD',
    fontSize: 12,
    fontWeight: '600',
  },

  inputContainer: {
    minHeight: 51,
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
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
    color: '#fafcf8',
    fontSize: 13,
  },

  passwordContainer: {
    minHeight: 51,
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 10,
  },

  passwordInput: {
    flex: 1,
    minHeight: 49,
    color: '#F8FAFC',
    fontSize: 13,
  },

  pickerContainer: {
    minHeight: 53,
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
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
    color: '#F8FAFC',
  },

  inputError: {
    borderColor: '#EF4444',
    borderWidth: 1.3,
  },

  error: {
    color: '#F87171',
    fontSize: 11,
    marginTop: 5,
  },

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
    borderColor: '#334155',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },

  termsText: {
    flex: 1,
    color: '#C4B5FD',
    fontSize: 11.5,
    lineHeight: 18,
  },

  divider: {
    height: 1,
    backgroundColor: '#334155',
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
    color: '#C4B5FD',
    fontSize: 12,
  },

  footerLink: {
    color: '#C4B5FD',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default styles;