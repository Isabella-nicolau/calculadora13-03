import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Addition() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState<number | null>(null);

  function calculate() {
    const res = Number(num1) + Number(num2);
    setResult(res);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adição</Text>

      <TextInput
        style={styles.input}
        placeholder="Primeiro Numero"
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
      />

      <TextInput
        style={styles.input}
        placeholder="Segundo Numero"
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
      />

      <TouchableOpacity style={styles.button} onPress={calculate}>
        <Text style={styles.text}>Calcular</Text>
      </TouchableOpacity>

      {result !== null && <Text style={styles.result}>Result: {result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:"center",alignItems:"center"},
  title:{fontSize:28,marginBottom:20},
  input:{borderWidth:1,width:200,padding:10,marginVertical:10,borderRadius:8},
  button:{backgroundColor:"#28a745",padding:15,borderRadius:10},
  text:{color:"#fff"},
  result:{fontSize:22,marginTop:20}
});