import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    Alert.alert('Login', `Email: ${email}\nPassword: ${password}`);
  };

  const handleGoogleLogin = () => {
    Alert.alert('Google Login', 'Google login pressed!');
  };

  const handleExit = () => {
    Alert.alert('Exit', 'App will close');
    // Use BackHandler.exitApp() for real app exit
  };

  return (
    <View style={styles.container}>
      {/* Exit button */}
      <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
        <MaterialIcons name="close" size={28} color="#333" />
      </TouchableOpacity>

      <Text style={styles.title}>Invex Tech</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={() => Alert.alert('Forgot Password')}>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>OR</Text>

        <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
          <FontAwesome
            name="google"
            size={20}
            color="#fff"
            style={{ marginRight: 10 }}
          />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>

        <Text style={styles.signupText}>
          Don't have an account? <Text style={styles.signupLink}>Sign Up</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7fa',
    justifyContent: 'center',
    padding: 20,
  },
  exitButton: {
    position: 'absolute',
    top: 45,
    right: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    color: '#4c1d95',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  forgot: {
    textAlign: 'right',
    color: '#4c1d95',
    marginBottom: 15,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#4c1d95',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  loginText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  orText: {
    textAlign: 'center',
    marginVertical: 12,
    color: '#aaa',
    fontWeight: '600',
  },
  googleButton: {
    flexDirection: 'row',
    backgroundColor: '#db4437',
    padding: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  signupText: {
    textAlign: 'center',
    marginTop: 18,
    color: '#555',
    fontSize: 14,
  },
  signupLink: {
    color: '#4c1d95',
    fontWeight: '700',
  },
});
