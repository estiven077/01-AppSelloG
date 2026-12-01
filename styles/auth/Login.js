// Archivo: styles/auth/Login.js

import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  keyboard: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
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

  topHeader: {
    height: 290,
    width: '100%',
    justifyContent: 'flex-end',
  },

  headerImage: {
    borderTopLeftRadius: 19,
    borderTopRightRadius: 19,
  },

  headerGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 22,
    paddingTop: 35,
  },

  welcomeTextContainer: {
    width: '100%',
  },

  welcomeTitle: {
    fontSize: 29,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    lineHeight: 36,
  },

  welcomeSubtitle: {
    fontSize: 14,
    color: '#F0ECF8',
    lineHeight: 21,
    maxWidth: 360,
  },

  cardContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
  },

  title: {
    fontSize: 23,
    fontWeight: '800',
    marginBottom: 7,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 22,
  },

  group: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 9,
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
    flexWrap: 'wrap',
    gap: 5,
  },

  inputContainer: {
    height: 53,
    borderWidth: 1,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  inputIcon: {
    marginRight: 11,
  },

  inputWithIcon: {
    flex: 1,
    height: '100%',
    fontSize: 14,
  },

  passwordContainer: {
    height: 53,
    borderWidth: 1,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
  },

  forgot: {
    fontSize: 12,
    fontWeight: '600',
  },

  error: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 6,
  },

  inputError: {
    borderColor: '#EF4444',
  },

  remember: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
    marginBottom: 23,
  },

  checkbox: {
    width: 19,
    height: 19,
    borderWidth: 1,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  rememberText: {
    fontSize: 13,
  },

  loginButton: {
    height: 52,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  disabledButton: {
    opacity: 0.6,
  },

  divider: {
    height: 1,
    marginTop: 25,
    marginBottom: 19,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },

  footerText: {
    fontSize: 13,
  },

  footerLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});

export default styles;