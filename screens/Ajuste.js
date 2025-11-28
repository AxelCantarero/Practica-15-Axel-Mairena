import { View, Text, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Ajustes() {
  const borrarDatos = async () => {
    try {
      await AsyncStorage.clear();
      alert("Datos borrados");
    } catch (e) {
      console.log("Error:", e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ajustes</Text>
      <Button title="Borrar todos los datos" onPress={borrarDatos} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
});
