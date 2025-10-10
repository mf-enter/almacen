import Constants from 'expo-constants';
import * as Linking from 'expo-linking';
import { useState } from 'react';
import { Alert, Platform, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

function getServerBaseUrl() {
  if (Platform.OS === 'web') return 'http://localhost:3000';
  const hostUri = (Constants as any)?.expoConfig?.hostUri || (Constants as any)?.expoGoConfig?.debuggerHost;
  let host = typeof hostUri === 'string' ? hostUri.split(':')[0] : 'localhost';
  if (Platform.OS === 'android' && (host === 'localhost' || host === '127.0.0.1')) {
    host = '10.0.2.2';
  }
  return `http://${host}:3000`;
}

export default function HomeScreen() {
  const [isLoading, setIsLoading] = useState(false);

  const handleOpenLogin = async () => {
    try {
      setIsLoading(true);
      const base = getServerBaseUrl();
      const loginUrl = `${base}/login`;
      
      // Verificar si la URL se puede abrir
      const canOpen = await Linking.canOpenURL(loginUrl);
      
      if (canOpen) {
        await Linking.openURL(loginUrl);
      } else {
        Alert.alert(
          'Error',
          'No se puede abrir la URL. Verifica que el servidor esté ejecutándose.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error opening URL:', error);
      Alert.alert(
        'Error',
        'Hubo un problema al abrir el enlace. Verifica la conexión.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Bienvenido a Almacén</ThemedText>
      <ThemedText>Presiona el botón para abrir la página de login.</ThemedText>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={handleOpenLogin}
        disabled={isLoading}
      >
        <ThemedText style={styles.buttonText}>
          {isLoading ? 'Abriendo...' : 'Ir a Login'}
        </ThemedText>
      </TouchableOpacity>
      
      <ThemedText style={styles.info}>
        Servidor: {getServerBaseUrl()}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  info: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 20,
    textAlign: 'center',
  },
});
