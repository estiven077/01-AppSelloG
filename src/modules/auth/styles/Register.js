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
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  mainCard: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(196, 181, 253, 0.2)',
    elevation: 8,
  },

  topHeader: {
    width: '100%',
    height: 260,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },

  headerImage: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  headerGradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    paddingHorizontal: 22,
    paddingBottom: 25,
  },

  headerTop: {
    position: 'absolute',
    top: 18,
    right: 18,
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
    fontSize: 12,
    fontWeight: '700',
  },

  welcomeTextContainer: {
    width: '100%',
  },

  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 8,
  },

  welcomeSubtitle: {
    color: '#E2E8F0',
    fontSize: 14,
    lineHeight: 21,
  },

  cardContainer: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 25,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginBottom: 7,
  },

  description: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 22,
  },

  group: {
    width: '100%',
    marginBottom: 17,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
    color: '#CBD5E1',
  },

  inputContainer: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 13,
  },

  inputIcon: {
    marginRight: 11,
  },

  inputWithIcon: {
    flex: 1,
    height: 50,
    color: '#F8FAFC',
    fontSize: 14,
  },

  passwordContainer: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 13,
    gap: 10,
  },

  passwordInput: {
    flex: 1,
    height: 50,
    color: '#F8FAFC',
    fontSize: 14,
  },

  pickerContainer: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 10,
  },

  pickerIcon: {
    marginLeft: 3,
    marginRight: 5,
  },

  picker: {
    flex: 1,
    height: 52,
    color: '#F8FAFC',
  },

  roleRow: {
    flexDirection: 'row',
    gap: 10,
  },

  roleCard: {
    flex: 1,
    minHeight: 125,
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 14,
    padding: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  roleIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 9,
  },

  roleTitle: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },

  roleSubtitle: {
    color: '#C4B5FD',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 5,
  },

  selectedRole: {
    borderColor: '#C4B5FD',
    backgroundColor: 'rgba(124, 58, 237, 0.15)',
  },

  remember: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 5,
    marginBottom: 17,
    gap: 10,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
  },

  rememberText: {
    flex: 1,
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 19,
  },

  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 5,
    marginBottom: 12,
    gap: 10,
  },

  footerLink: {
    color: '#C4B5FD',
    fontSize: 13,
    fontWeight: '700',
  },

  registerButton: {
    width: '100%',
    minHeight: 52,
    backgroundColor: '#7C3AED',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
    elevation: 3,
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  continueButton: {
    width: '100%',
    minHeight: 52,
    backgroundColor: '#7C3AED',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },

  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 22,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },

  footerText: {
    color: '#CBD5E1',
    fontSize: 13,
  },

  error: {
    color: '#F87171',
    fontSize: 12,
    marginTop: 5,
  },

  errorTerminos: {
    marginBottom: 10,
  },

  inputError: {
    borderColor: '#EF4444',
  },

  disabledButton: {
    opacity: 0.6,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 18,
  },

  backButtonText: {
    color: '#C4B5FD',
    fontSize: 13,
    fontWeight: '600',
  },

  helperText: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 18,
  },
});

export default styles;
