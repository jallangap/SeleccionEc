import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  // Estado para controlar la transición automática de pantallas
  const [mostrarSplash, setMostrarSplash] = useState(true);

  // Temporizador para controlar la duración del Splash Screen (3 segundos)
  useEffect(() => {
    const timer = setTimeout(() => {
      setMostrarSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Función interactiva requerida para el botón del Home
  const handlePressBoton = () => {
    Alert.alert(
      "¡Rumbo al Mundial!", 
      "Apoyando con todo a la Selección Ecuatoriana de Fútbol. ¡Vamos La Tri!"
    );
  };

  // 1. COMPONENTE: SPLASH SCREEN (PANTALLA DE BIENVENIDA)
  if (mostrarSplash) {
    return (
      <View style={styles.splashContainer}>
        <Image 
          source={require('./assets/logo.png')} 
          style={styles.splashLogo} 
        />
        <Text style={styles.splashTitle}>Ecuador - La Tri</Text>
        <ActivityIndicator size="large" color="#003DA5" />
      </View>
    );
  }

  // 2. COMPONENTE: HOME SCREEN (PANTALLA DE INICIO PRINCIPAL)
  return (
    <View style={styles.homeContainer}>
      <Text style={styles.homeTitle}>SELECCIÓN ECUATORIANA DE FÚTBOL</Text>
      
      <Image 
        source={require('./assets/logo.png')} 
        style={styles.homeLogo} 
      />

      {/* Tarjeta de Datos Básicos */}
      <View style={styles.infoCard}>
        <Text style={styles.cardHeader}>📊 Datos Oficiales del Equipo</Text>
        <View style={styles.divider} />
        
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>📌 Confederación: </Text>CONMEBOL
        </Text>
        
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>👔 Entrenador actual: </Text>Sebastián Beccacece
        </Text>
        
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>🏟️ Estadio: </Text>Estadio Rodrigo Paz Delgado (Quito)
        </Text>
      </View>

      {/* Elemento Interactivo Requerido */}
      <TouchableOpacity style={styles.buttonInteract} onPress={handlePressBoton}>
        <Text style={styles.buttonText}>📢 Alentar a la Selección</Text>
      </TouchableOpacity>
    </View>
  );
}

// ESTILOS VISUALES CONSISTENTES CON LOS COLORES DE LA TRI
const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#FFCC00', // Amarillo Oficial
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 15,
  },
  splashTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#003DA5', // Azul Oficial
    marginBottom: 25,
  },
  homeContainer: {
    flex: 1,
    backgroundColor: '#f7f9fc',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  homeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003DA5',
    textAlign: 'center',
  },
  homeLogo: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
  },
  infoCard: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  cardHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  divider: {
    height: 2,
    backgroundColor: '#FFCC00',
    marginBottom: 15,
  },
  infoText: {
    fontSize: 15,
    marginBottom: 12,
    color: '#444',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#222',
  },
  buttonInteract: {
    backgroundColor: '#d51e2d', // Rojo Oficial
    width: '100%',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});