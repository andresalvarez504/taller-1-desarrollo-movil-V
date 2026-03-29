// TipsStyles.js - Styles for TipsScreen

import { StyleSheet } from 'react-native';

const TipsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    backgroundColor: '#4a90d9',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  counter: {
    fontSize: 13,
    color: '#d0e8ff',
    marginTop: 4,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  tipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
  },
  tipEmoji: {
    fontSize: 70,
    marginBottom: 16,
  },
  tipTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 12,
  },
  tipDescription: {
    fontSize: 15,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 22,
  },
  nextButton: {
    backgroundColor: '#4a90d9',
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  autoText: {
    textAlign: 'center',
    color: '#a0aec0',
    fontSize: 12,
    marginBottom: 8,
  },
});

export default TipsStyles;
