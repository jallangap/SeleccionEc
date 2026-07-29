import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ActivityIndicator, 
  TouchableOpacity, 
  Alert, 
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar
} from 'react-native';

// Importación oficial para reproducir videos locales en Expo
import { Video, ResizeMode } from 'expo-av';

export default function App() {
  const [mostrarSplash, setMostrarSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  // Temporizador de 3 segundos para el Splash Screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setMostrarSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Función interactiva para el botón de felicitar a la selección
  const handlePressBoton = () => {
    Alert.alert(
      "¡Enhorabuena!", 
      "¡Felicidades a la Selección Española por coronarse Campeona del Mundo 2026! 🏆🇪🇸"
    );
  };

  // --------------------------------------------------------
  // 1. PANTALLA SPLASH SCREEN
  // --------------------------------------------------------
  if (mostrarSplash) {
    return (
      <View style={styles.splashContainer}>
        <Image 
          source={require('./assets/espana.png')} 
          style={styles.splashLogo} 
        />
        <Text style={styles.splashTitle}>Dirigiendo al Home...</Text>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  // --------------------------------------------------------
  // 2. PANTALLA PRINCIPAL
  // --------------------------------------------------------
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainContainer}>
        
        {/* ZONA SUPERIOR: Encabezado Fijo */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>CAMPEÓN DEL MUNDO 2026</Text>
        </View>

        {/* ZONA MEDIA: Contenido Dinámico con Scroll */}
        <ScrollView 
          style={styles.scrollArea} 
          contentContainerStyle={styles.scrollContent}
        >
          
          {/* PESTAÑA 1: HOME (Subcampeón Argentina) */}
          {activeTab === 'home' && (
            <View style={styles.cardContainer}>
              <Image source={require('./assets/equipo.jpg')} style={styles.cardImage} />
              <Text style={styles.cardTitle}>Equipo Subcampeón del Mundo</Text>
              <View style={styles.divider} />
              <Text style={styles.infoLabel}>Fecha de la final: <Text style={styles.infoValue}>19 de julio de 2026.</Text></Text>
              <Text style={styles.infoLabel}>Equipo: <Text style={styles.infoValue}>Argentina</Text></Text>
              <Text style={styles.infoLabel}>Marcador: <Text style={styles.infoValue}>1 - 0</Text></Text>
              <Text style={styles.infoLabel}>Entrenador: <Text style={styles.infoValue}>Lionel Scaloni, quien defendió el esfuerzo de sus jugadores tras las críticas recibidas.</Text></Text>
            </View>
          )}

          {/* PESTAÑA 2: ESPAÑA (Campeón + Botón de Felicitar) */}
          {activeTab === 'espana' && (
            <View style={styles.cardContainer}>
              <Image source={require('./assets/espana.png')} style={styles.cardImage} />
              <Text style={styles.cardTitle}>España Campeón del Mundo 2026</Text>
              <View style={styles.divider} />
              <Text style={styles.infoLabel}>Detalles: <Text style={styles.infoValue}>España 1 - 0 Argentina (en la prórroga).</Text></Text>
              <Text style={styles.infoLabel}>Gol de la Victoria: <Text style={styles.infoValue}>Ferran Torres anotó en el minuto 106 tras una asistencia de cabeza de Nico Williams, luego de un centro de Pedro Porro.</Text></Text>
              <Text style={styles.infoLabel}>Información extra: <Text style={styles.infoValue}>El argentino Enzo Fernández fue expulsado al final del tiempo reglamentario.</Text></Text>
              
              {/* Botón de felicitar ÚNICAMENTE en la pestaña de España */}
              <TouchableOpacity style={styles.actionButton} onPress={handlePressBoton}>
                <Text style={styles.actionButtonText}>Felicitar a la selección</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* PESTAÑA 3: ACERCA DE MÍ (Video + Información Personal) */}
          {activeTab === 'acerca' && (
            <View style={styles.cardContainer}>
              <Text style={styles.cardTitle}>Acerca de mí</Text>
              <View style={styles.divider} />
              <Text style={styles.infoLabel}>Nombre: <Text style={styles.infoValue}>Johan Llanga</Text></Text>
              <Text style={styles.infoLabel}>Edad: <Text style={styles.infoValue}>25 años </Text></Text>
              <Text style={styles.infoLabel}>Materia: <Text style={styles.infoValue}>Programación para dispositivos móviles</Text></Text>
              
              {/* Reproductor llamando directo al archivo en assets */}
              <Video
                style={styles.videoPlayer}
                source={require('./assets/yo.mp4')}
                useNativeControls
                resizeMode={ResizeMode.CONTAIN}
                isLooping
              />
            </View>
          )}

        </ScrollView>

        {/* ZONA INFERIOR: Barra de Navegación (Elevada para evitar choque con botones del sistema) */}
        <View style={styles.bottomNavBar}>
          <TouchableOpacity 
            style={[styles.navButton, activeTab === 'home' && styles.navButtonActive]} 
            onPress={() => setActiveTab('home')}
          >
            <Text style={[styles.navButtonText, activeTab === 'home' && styles.navButtonTextActive]}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.navButton, activeTab === 'espana' && styles.navButtonActive]} 
            onPress={() => setActiveTab('espana')}
          >
            <Text style={[styles.navButtonText, activeTab === 'espana' && styles.navButtonTextActive]}>España</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.navButton, activeTab === 'acerca' && styles.navButtonActive]} 
            onPress={() => setActiveTab('acerca')}
          >
            <Text style={[styles.navButtonText, activeTab === 'acerca' && styles.navButtonTextActive]}>Acerca de mí</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

// --------------------------------------------------------
// ESTILOS DE LA APLICACIÓN
// --------------------------------------------------------
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  
  // --- Splash Screen ---
  splashContainer: {
    flex: 1,
    backgroundColor: '#0B1324',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  splashTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
  },

  // --- ZONA 1: Header ---
  header: {
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003DA5',
  },

  // --- ZONA 2: Contenido ---
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 30,
  },
  cardContainer: {
    backgroundColor: '#ffffff',
    width: '100%',
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 10,
  },
  cardImage: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a202c',
    marginBottom: 8,
    textAlign: 'center',
  },
  divider: {
    height: 2,
    backgroundColor: '#e2e8f0',
    marginVertical: 10,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4a5568',
    marginBottom: 8,
  },
  infoValue: {
    fontWeight: 'normal',
    color: '#2d3748',
  },
  videoPlayer: {
    width: '100%',
    height: 220,
    borderRadius: 8,
    backgroundColor: '#000',
    marginTop: 15,
  },
  actionButton: {
    backgroundColor: '#003DA5',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  actionButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // --- ZONA 3: Barra de Navegación Inferior ---
  bottomNavBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingTop: 12,
    paddingHorizontal: 15,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    justifyContent: 'space-between',
    gap: 10,
    // Espaciado inferior para elevar los botones sobre los gestos/botones de Android/iOS
    paddingBottom: Platform.OS === 'ios' ? 25 : 50,
    marginBottom: Platform.OS === 'android' ? 10 : 0,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  navButtonActive: {
    backgroundColor: '#003DA5',
  },
  navButtonText: {
    color: '#4a5568',
    fontWeight: 'bold',
    fontSize: 13,
  },
  navButtonTextActive: {
    color: '#ffffff',
  },
});