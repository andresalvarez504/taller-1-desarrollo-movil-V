// PetListScreen.js - Screen that shows the list of registered pets
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import PetListStyles from '../styles/PetListStyles';
import {INITIAL_PETS} from '../data/PetsData';



const PetListScreen = ({ navigation }) => {

 const [pets, setPets] = useState(INITIAL_PETS || []);
  const handlePetPress = (pet) => {
    navigation.navigate('PetDetail', { pet: pet });
  };
  const renderPetCard = ({ item }) => {
    return (
      <TouchableOpacity
        style={PetListStyles.card}
        onPress={() => handlePetPress(item)}
      >
        <Text style={PetListStyles.cardEmoji}>{item.emoji}</Text>
        <View style={PetListStyles.cardInfo}>
          <Text style={PetListStyles.cardName}>{item.name}</Text>
          <Text style={PetListStyles.cardSpecies}>{item.species} {item.breed}</Text>
        </View>
        <Text style={PetListStyles.cardArrow}>›</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={PetListStyles.container}>
      <View style={PetListStyles.header}>
        <Text style={PetListStyles.headerTitle}> Mascotas</Text>
        <Text style={PetListStyles.headerSubtitle}>
          {pets.length} mascota{pets.length !== 1 ? 's' : ''} registrada{pets.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        renderItem={renderPetCard}
        contentContainerStyle={PetListStyles.listContent}
        ListEmptyComponent={
          <Text style={PetListStyles.emptyText}>No hay mascotas registradas</Text>
        }
      />
    </SafeAreaView>
  );
};

export default PetListScreen;
