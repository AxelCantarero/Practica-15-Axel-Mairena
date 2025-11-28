import React, { useState, useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet, TextInput, TouchableOpacity, Animated } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import Item from "../components/Item";
import { saveData, loadData } from "../utils/storage";

export default function Inicio({ navigation }) {
  const [datos, setDatos] = useState([]);

  const [nombre, setNombre] = useState("");

  const [color, setColor] = useState("white");

  useEffect(() => {
    const interval = setInterval(() => {
      setColor((prev) => (prev === "white" ? "#d1f7ff" : "white"));
    }, 2000); 

    return () => clearInterval(interval);
  }, []);

  const animacion = useState(new Animated.Value(1))[0];

  const animar = () => {
    Animated.sequence([
      Animated.timing(animacion, {
        toValue: 0.7,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(animacion, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const cargarDatos = async () => {
    const data = await loadData("items");
    setDatos(data);
  };

  useFocusEffect(
    React.useCallback(() => {
      cargarDatos();
    }, [])
  );

  const agregarDato = async () => {
    const nuevo = { id: Date.now(), nombre: "Elemento " + (datos.length + 1) };
    const nuevosDatos = [...datos, nuevo];
    setDatos(nuevosDatos);
    await saveData("items", nuevosDatos);
  };

  return (
    <View style={[styles.container, { backgroundColor: color }]}>
      <Text style={styles.title}>Inicio</Text>

      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Escribe tu nombre"
      />
      <Text style={styles.bienvenida}>
        {nombre ? `Bienvenido, ${nombre}!` : "Escribe tu nombre arriba"}
      </Text>

      <Animated.View style={{ transform: [{ scale: animacion }] }}>
        <TouchableOpacity style={styles.botonAnimado} onPress={animar}>
          <Text style={{ fontSize: 18 }}>Púlsame</Text>
        </TouchableOpacity>
      </Animated.View>

      <Button title="Agregar elemento" onPress={agregarDato} />

      <FlatList
        data={datos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Item
            title={item.nombre}
            onPress={() => navigation.navigate("Detalle", { item })}
          />
        )}
      />

      <Button
        title="Ir a Ajustes"
        onPress={() => navigation.navigate("Ajustes")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, transition: "background-color 1s" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  bienvenida: {
    fontSize: 18,
    marginBottom: 20,
  },
  botonAnimado: {
    backgroundColor: "#ffeb99",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
});
