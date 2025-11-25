import "../../global.css"; 
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { MaterialIcons, FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    Alert.alert("Login", `Email: ${email}\nPassword: ${password}`);
    router.push("/(tabs)/home"); // Navigate to Home
  };

  const handleGoogleLogin = () => {
    Alert.alert("Google Login", "Google login pressed!");
  };

  const handleExit = () => {
    Alert.alert("Exit", "App will close");
    // BackHandler.exitApp() can be used in real app
  };

  return (
    <View className="flex-1 bg-gray-100 justify-center p-5">
      {/* Exit Button */}
      {/* <TouchableOpacity
        className="absolute top-12 right-5"
        onPress={handleExit}
      >
        <MaterialIcons name="close" size={28} color="#333" />
      </TouchableOpacity> */}

      {/* App Title */}
      <Text className="text-4xl font-extrabold text-purple-900 text-center mb-8">
        Invex Tech
      </Text>

      {/* Login Form */}
      <View className=" rounded-2xl p-5  border-4">
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base"
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base"
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={() => Alert.alert("Forgot Password")}>
          <Text className="text-right text-purple-900 font-semibold mb-4">
            Forgot password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-purple-900 py-4 rounded-xl items-center mb-3"
          onPress={handleLogin}
        >
          <Text className="text-white font-bold text-base">Login</Text>
        </TouchableOpacity>

        <Text className="text-center text-gray-400 font-semibold my-3">OR</Text>

        <TouchableOpacity
          className="flex-row bg-red-600 py-4 rounded-xl justify-center items-center mb-4"
          onPress={handleGoogleLogin}
        >
          <FontAwesome
            name="google"
            size={20}
            color="#fff"
            style={{ marginRight: 10 }}
          />
          <Text className="text-white font-semibold text-base">
            Continue with Google
          </Text>
        </TouchableOpacity>

        <Text className="text-center text-gray-600 text-sm">
          Don't have an account?{" "}
          <Text className="text-purple-900 font-bold">Sign Up</Text>
        </Text>
      </View>
    </View>
  );
}
