import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Division(){

const [num1,setNum1]=useState("");
const [num2,setNum2]=useState("");
const [result,setResult]=useState<number | null>(null);

function calculate(){

const n1 = Number(num1);
const n2 = Number(num2);

if(n2 === 0){
Alert.alert("Error","Cannot divide by zero");
return;
}

setResult(n1 / n2);

}

return(
<View style={styles.container}>
<Text style={styles.title}>Divisão</Text>

<TextInput style={styles.input} placeholder="Primeiro Numero" keyboardType="numeric" value={num1} onChangeText={setNum1}/>
<TextInput style={styles.input} placeholder="Segundo Numero" keyboardType="numeric" value={num2} onChangeText={setNum2}/>

<TouchableOpacity style={styles.button} onPress={calculate}>
<Text style={styles.text}>Calcular</Text>
</TouchableOpacity>

{result !== null && <Text style={styles.result}>Result: {result}</Text>}

</View>
);
}

const styles=StyleSheet.create({
container:{flex:1,justifyContent:"center",alignItems:"center"},
title:{fontSize:28,marginBottom:20},
input:{borderWidth:1,width:200,padding:10,marginVertical:10,borderRadius:8},
button:{backgroundColor:"#9c27b0",padding:15,borderRadius:10},
text:{color:"#fff"},
result:{fontSize:22,marginTop:20}
});