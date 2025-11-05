import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login realizado com sucesso!");
      navigation.navigate("Home");
    } catch (error) {
      alert("Erro ao fazer login: " + error.message);
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo!</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        onChangeText={setEmail}
        placeholderTextColor="#ccc"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        onChangeText={setPassword}
        placeholderTextColor="#ccc"
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => navigation.navigate("Register/Firebase")}
      >
        <Text style={styles.buttonSecondaryText}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#FFD700", // Gold
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
    textAlign: "center",
    color: "#4B0082", // Indigo
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#ffffff",
    color: "#000000",
    borderWidth: 2,
    borderColor: "#FF6347", // Tomato
    marginBottom: 10,
    padding: 15,
    borderRadius: 10,
  },
  button: {
    backgroundColor: "#FF1493", // DeepPink
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  buttonSecondary: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    borderColor: "#FF1493", // DeepPink
    borderWidth: 2,
  },
  buttonSecondaryText: {
    color: "#FF1493", // DeepPink
    fontWeight: "bold",
  },
});