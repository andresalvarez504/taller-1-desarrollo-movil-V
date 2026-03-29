// RegisterPetStyles.js - Styles for RegisterPetScreen

import { StyleSheet } from 'react-native';

const RegisterPetStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  scrollContent: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '600',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#2d3748',
  },
  inputFocused: {
    borderColor: '#4a90d9',
  },
  registerButton: {
    backgroundColor: '#4a90d9',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  registerButtonDisabled: {
    backgroundColor: '#a0c4e8',
  },
  registerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#e2e8f0',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  clearButtonText: {
    color: '#4a5568',
    fontSize: 15,
    fontWeight: '600',
  },
  validationText: {
    fontSize: 12,
    color: '#e53e3e',
    marginTop: 4,
  },
});

export default RegisterPetStyles;
