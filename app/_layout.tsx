import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Calculadora" }} />
      <Stack.Screen name="addition" options={{ title: "Adição" }} />
      <Stack.Screen name="subtraction" options={{ title: "Subtração" }} />
      <Stack.Screen name="multiplication" options={{ title: "Multiplicação" }} />
      <Stack.Screen name="division" options={{ title: "Divisão" }} />
    </Stack>
  );
}