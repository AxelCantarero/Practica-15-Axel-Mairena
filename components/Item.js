import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Item({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    backgroundColor: "#ddd",
    marginVertical: 8,
    borderRadius: 10,
  },
  text: {
    fontSize: 18,
  },
});
