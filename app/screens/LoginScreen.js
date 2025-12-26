import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import { API } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen({ onSuccess }) {
  const { setAuth } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });
  
      console.log("LOGIN SUCCESS:", res.data);
      setAuth(res.data);
      onSuccess();
    } catch (err) {
      console.log("LOGIN FAILED");
      console.log("Error message:", err.message);
      console.log("Error response:", err.response?.data);
      console.log("Error status:", err.response?.status);
    }
  };
  
  return (
    <View style={{ padding: 20 }}>
      <Text>Login</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <Button title="Login" onPress={login} />
    </View>
  );
}
