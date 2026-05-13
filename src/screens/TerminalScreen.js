import { View, Text, ScrollView } from 'react-native';
import useLocation from '../core/location/UseLocation';
import { NODES } from '../core/location/nodes';
import { getDistance } from '../core/utils/haversine';

export default function TerminalScreen() {
  const { location, errorMsg } = useLocation();

  // 🧠 Estado inicial
  if (errorMsg) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>
          > ERROR: {errorMsg}
        </Text>
      </View>
    );
  }

  if (!location) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          > Inicializando Geo-Radar...
        </Text>
        <Text style={styles.text}>
          > Escaneando ubicación...
        </Text>
      </View>
    );
  }

  // 📐 Calcular distancias
  const nodesWithDistance = NODES.map((node) => {
    const distance = getDistance(
      location.latitude,
      location.longitude,
      node.lat,
      node.lon
    );

    return { ...node, distance };
  });

  // 📡 Filtrar nodos cercanos
  const availableNodes = nodesWithDistance.filter(
    (node) => node.distance <= 500
  );

  // 🎯 Nodo más cercano
  const closestNode = nodesWithDistance.reduce((prev, current) =>
    prev.distance < current.distance ? prev : current
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.text}>
        > Sistema ShadowNet iniciado
      </Text>

      <Text style={styles.text}>
        > Coordenadas detectadas:
      </Text>

      <Text style={styles.text}>
        > Lat: {location.latitude.toFixed(5)}
      </Text>

      <Text style={styles.text}>
        > Lon: {location.longitude.toFixed(5)}
      </Text>

      <Text style={styles.separator}>
        -------------------------------
      </Text>

      <Text style={styles.text}>
        > Nodo más cercano:
      </Text>

      <Text style={styles.highlight}>
        > {closestNode.name} ({Math.round(closestNode.distance)}m)
      </Text>

      <Text style={styles.separator}>
        -------------------------------
      </Text>

      {availableNodes.length === 0 ? (
        <Text style={styles.warning}>
          > No hay nodos en rango (500m)
        </Text>
      ) : (
        <>
          <Text style={styles.text}>
            > Nodos disponibles:
          </Text>

          {availableNodes.map((node) => (
            <View key={node.id}>
              <Text style={styles.text}>
                > [{node.name}] ({Math.round(node.distance)}m)
              </Text>
              <Text style={styles.mission}>
                > Misión: {node.mission}
              </Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  text: {
    color: '#39FF14',
    fontFamily: 'Courier',
    marginBottom: 5,
  },
  highlight: {
    color: '#39FF14',
    fontFamily: 'Courier',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  warning: {
    color: '#FFB000',
    fontFamily: 'Courier',
    marginTop: 10,
  },
  error: {
    color: 'red',
    fontFamily: 'Courier',
  },
  mission: {
    color: '#FFB000',
    fontFamily: 'Courier',
    marginBottom: 10,
  },
  separator: {
    color: '#39FF14',
    marginVertical: 10,
  },
};