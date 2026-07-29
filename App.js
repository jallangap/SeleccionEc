import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, Video, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  // Estado para controlar la transición automática de pantallas
  const [mostrarSplash, setMostrarSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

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
      "¡Flipas tío!", 
      "Os apoyamos mogollón con toda nuestra onda vital. ¡Vamos España! 🇪🇸💪",
    );
  };

  // 1. COMPONENTE: SPLASH SCREEN (PANTALLA DE BIENVENIDA)
  if (mostrarSplash) {
    return (
      <View style={styles.splashContainer}>
        <Image 
          source={require('./assets/España.png')} 
          style={styles.splashLogo} 
        />
        <Text style={styles.splashTitle}>Dirigiendo al Home...</Text>
        <ActivityIndicator size="large" color="#e4e6eb" />
      </View>
    );
  }

  // 2. COMPONENTE: HOME SCREEN (PANTALLA DE INICIO PRINCIPAL)
  const tabs = [
    { key: 'home', label: 'Home' },
    { key: 'España', label: 'España' },
    { key: 'Acerca de mi', label: 'Acerca de mi' },
  ];

  const renderTabContent = () => {
    if (activeTab === 'España') {
      return (
        <View style={styles.infoCard}>
        <Text style={styles.cardHeader}>&#x1f1ea;&#x1f1f8; España Campeón del Mundo 2026</Text>
        <View style={styles.divider} />
        
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>&#9917; Detalles: </Text>España 1 - 0 Argentina (en la prórroga).
        </Text>
        
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>&#127941; Gol de la Victoria: </Text>Ferran Torres anotó en el minuto 106 tras una asistencia de cabeza de Nico Williams, luego de un centro de Pedro Porro.
        </Text>
          
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>🏟️ Información extra: </Text> El argentino Enzo Fernández fue expulsado al final del tiempo reglamentario.
        </Text>
      </View>
      );
    }

    if (activeTab === 'Acerca de mi') {
      return (
        <View style={styles.infoCard}>
          <Text style={styles.cardHeader}>🎥 Soy sho</Text>
          <View style={styles.divider} />
          <Text style={styles.infoText}>Acá pondré mi video pero aún no sé como</Text>
          
          <Video 
        source={require('./video/Yo.mp4')}
        style={{ width: '100%', height: 200, borderRadius: 8 }}
        controls
        resizeMode="cover"
      />





        </View>
      );
    }

    return (
      <View style={styles.infoCard}>
        <Text style={styles.cardHeader}>&#x1f1e6;&#x1f1f7; Equipo Sub Camepon del mundo</Text>
        <View style={styles.divider} />
        
<Text style={styles.infoText}>
          <Text style={styles.boldText}>Fecha de la final: </Text>19 de julio de 2026.
        </Text>

        <Text style={styles.infoText}>
          <Text style={styles.boldText}>&#9917; Equipo: </Text>Argentina
        </Text>
        
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>&#127941; Marcador: </Text>&#x1f1ea;&#x1f1f8; 1 - 0 &#x1f1e6;&#x1f1f7;
        </Text>
        
        <Text style={styles.infoText}>
          <Text style={styles.boldText}>🏟️ Entrenador: </Text> Lionel Scaloni, quien defendió el esfuerzo de sus jugadores tras las críticas recibidas
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.homeContainer}>
      <Text style={styles.homeTitle}>CAMPEON DEL MUNDO 2026</Text>
      
      <Image 
        source={require('./assets/España.png')} 
        style={styles.homeLogo} 
      />

      <View style={styles.navBar}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.navButton, isActive && styles.navButtonActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.navButtonText, isActive && styles.navButtonTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {renderTabContent()}

      {/* Elemento Interactivo Requerido */}
      <TouchableOpacity style={styles.buttonInteract} onPress={handlePressBoton}>
        <Text style={styles.buttonText}>📢 Felicitar a la selección</Text>
      </TouchableOpacity>
    </View>
  );

  












  
}























// ESTILOS VISUALES CONSISTENTES CON LOS COLORES DE LA TRI
const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#f82f07', // Amarillo Oficial
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    width: 300,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 15,
  },
  splashTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#dce1e8', // Azul Oficial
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
  navBar: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 12,
    gap: 8,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#e8eefc',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  navButtonActive: {
    backgroundColor: '#5e6e89',
  },
  navButtonText: {
    color: '#a52f00',
    fontWeight: 'bold',
  },
  navButtonTextActive: {
    color: '#fff',
  },
  homeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000103',
    textAlign: 'center',
  },
  homeLogo: {
    width: 300,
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