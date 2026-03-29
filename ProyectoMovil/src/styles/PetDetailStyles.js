// PetDetailStyles.js - Styles for PetDetailScreen

import { StyleSheet } from 'react-native';

const PetDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  emojiContainer: {
    backgroundColor: '#4a90d9',
    alignItems: 'center',
    paddingVertical: 30,
  },
  emojiText: {
    fontSize: 80,
  },
  card: {
    backgroundColor: '#ffffff',
    margin: 16,
    borderRadius: 14,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 4,
  },
  petName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  infoLabel: {
    fontSize: 15,
    color: '#718096',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 15,
    color: '#2d3748',
    fontWeight: '600',
  },
  favoriteContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  favoriteButton: {
    backgroundColor: '#fff0f3',
    borderWidth: 1,
    borderColor: '#e8a0b0',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  favoriteButtonActive: {
    backgroundColor: '#e8a0b0',
  },
  favoriteText: {
    fontSize: 16,
    color: '#c0607a',
  },
  visitContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  visitText: {
    fontSize: 13,
    color: '#a0aec0',
  },
  backButton: {
    backgroundColor: '#4a90d9',
    margin: 16,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PetDetailStyles;
