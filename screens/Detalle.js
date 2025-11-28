import { View, Text, StyleSheet } from "react-native";

export default function Detalle({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalle del Elemento</Text>
      <Text style={styles.text}>ID: {item.id}</Text>
      <Text style={styles.text}>Nombre: {item.nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  text: { fontSize: 18, marginVertical: 6 },
});
