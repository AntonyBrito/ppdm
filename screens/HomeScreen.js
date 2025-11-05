import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { TapGestureHandler } from "react-native-gesture-handler";

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);

  const colors = ["#FFD700", "#FF6347", "#FF1493"]; // Gold, Tomato, DeepPink

  const onSingleTap = () => {
    setCount(count + 1);
    setColorIndex((colorIndex + 1) % colors.length);
  };

  const resetCount = () => {
    setCount(0);
    setColorIndex(0);
  };

  return (
    <TapGestureHandler onActivated={onSingleTap}>
      <View style={[styles.container, { backgroundColor: colors[colorIndex] }]}>
        <Text style={styles.title}>Bem-vindo à Home!</Text>
        <Text style={styles.subtitle}>Toque na tela</Text>
        <Text style={styles.subtitle}>Contagem de toques: {count}</Text>
        <TouchableOpacity style={styles.button} onPress={resetCount}>
          <Text style={styles.buttonText}>Resetar</Text>
        </TouchableOpacity>
      </View>
    </TapGestureHandler>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: "#4B0082", // Indigo
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#4B0082", // Indigo
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#FF1493", // DeepPink
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});
