import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import CARE_TIPS from '../data/tipsData';
import TipsStyles from '../styles/TipsStyles';

//tiempo de rotacion en pantalla en milisegundos 
const ROTATION_INTERVAL = 5000;

const TipsScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [tips,setTips] = useState(CARE_TIPS);
  const [infoMessage, setInfoMessage] = useState('');
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % tips.length);
    }, ROTATION_INTERVAL);
    return () => clearInterval(intervalId);
  }, []);

  
  useEffect(() => {
    setInfoMessage(`Consejo ${currentIndex + 1} de ${tips.length}`);
  }, [currentIndex]);

  const handleNextTip = () => {
    setCurrentIndex((prev) => (prev + 1) % tips.length);
  };

  const currentTip = tips[currentIndex];

  return (
    <SafeAreaView style={TipsStyles.container}>
  
      <View style={TipsStyles.header}>
        <Text style={TipsStyles.headerTitle}> Consejos de Cuidado</Text>
        <Text style={TipsStyles.counter}>{infoMessage}</Text>
      </View>


      <View style={TipsStyles.cardContainer}>
        <View style={TipsStyles.tipCard}>
          <Text style={TipsStyles.tipEmoji}>{currentTip.emoji}</Text>
          <Text style={TipsStyles.tipTitle}>{currentTip.title}</Text>
          <Text style={TipsStyles.tipDescription}>{currentTip.description}</Text>
        </View>
      </View>

      <TouchableOpacity style={TipsStyles.nextButton} onPress={handleNextTip}>
        <Text style={TipsStyles.nextButtonText}>Siguiente consejo</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default TipsScreen;
