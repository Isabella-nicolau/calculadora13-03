import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/addition")}
      >
        <Text style={styles.text}>Adição</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/subtraction")}
      >
        <Text style={styles.text}>Subtração</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/multiplication")}
      >
        <Text style={styles.text}>Multiplicação</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/division")}
      >
        <Text style={styles.text}>Divisão</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    width: 200,
    marginVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  text: {
    color: "#fff",
    fontSize: 18,
  },
});