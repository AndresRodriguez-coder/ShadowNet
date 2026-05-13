import { View, Text, TouchableOpacity, Vibration } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useState } from 'react';

export default function LockScreen({ navigation }) {
  const [fails, setFails] = useState(0);
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(false);

  const authenticate = async () => {
    if (locked) return;

    setLoading(true);

    const compatible = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (!compatible || !enrolled) {
      alert('No hay biometría disponible en este dispositivo');
      setLoading(false);
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Validando operador...',
      fallbackLabel: 'Acceso denegado',
    });

    setLoading(false);

    if (result.success) {
      navigation.replace('Terminal');
    } else {
      const newFails = fails + 1;
      setFails(newFails);

      if (newFails >= 3) {
        triggerSelfDestruct();
      }
    }
  };

  const triggerSelfDestruct = () => {
    setLocked(true);

    // Vibración intensa 5s
    Vibration.vibrate(5000);
  };

  if (locked) {
    return (
      <View style={{ flex: 1, backgroundColor: 'black', justifyContent: 'center' }}>
        <Text style={{ color: 'red', textAlign: 'center' }}>
          ⚠️ PROTOCOLO DE AUTODESTRUCCIÓN ACTIVADO
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: '#39FF14', marginBottom: 20 }}>
        Iniciando verificación biométrica...
      </Text>

      <TouchableOpacity
        onPress={authenticate}
        style={{
          borderWidth: 1,
          borderColor: '#39FF14',
          padding: 10
        }}
      >
        <Text style={{ color: '#39FF14' }}>
          {loading ? 'Escaneando...' : 'ESCANEAR'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}