import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import PetDetailStyles from '../styles/PetDetailStyles';

const PetDetailScreen = ({ route, navigation }) => {
  const { pet } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: pet.name });
  }, [pet]);


  return (
    <SafeAreaView style={PetDetailStyles.container}>
      <ScrollView>
        <View style={PetDetailStyles.emojiContainer}>
          <Text style={PetDetailStyles.emojiText}></Text>
        </View>

        <View style={PetDetailStyles.card}>
          <Text style={PetDetailStyles.petName}>{pet.name}</Text>

          <View style={PetDetailStyles.infoRow}>
            <Text style={PetDetailStyles.infoLabel}>Especie</Text>
            <Text style={PetDetailStyles.infoValue}>{pet.species}</Text>
          </View>

          <View style={PetDetailStyles.infoRow}>
            <Text style={PetDetailStyles.infoLabel}>Raza</Text>
            <Text style={PetDetailStyles.infoValue}>{pet.breed}</Text>
          </View>

          <View style={PetDetailStyles.infoRow}>
            <Text style={PetDetailStyles.infoLabel}>Edad</Text>
            <Text style={PetDetailStyles.infoValue}>{pet.age} año{pet.age !== 1 ? 's' : ''}</Text>
          </View>

          <View style={PetDetailStyles.infoRow}>
            <Text style={PetDetailStyles.infoLabel}>Peso</Text>
            <Text style={PetDetailStyles.infoValue}>{pet.weight} kg</Text>
          </View>
        </View>

        <TouchableOpacity
          style={PetDetailStyles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={PetDetailStyles.backButtonText}> Volver</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PetDetailScreen;
