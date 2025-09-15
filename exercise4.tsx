import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Title from './components/Title';
import InputField from './components/InputField';
import ButtonCustom from './components/ButtonCustom';

const LoginScreen: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    console.log('Username:', username);
    console.log('Password:', password);
  };

  const handleSocialLogin = (platform: string) => {
    console.log(`Login with ${platform}`);
  };

  return (
    <View style={styles.container}>
      <Title text="Welcome" />

      <InputField
        label="Username"
        placeholder="Masukan username anda"
        value={username}
        onChangeText={setUsername}
      />

      <InputField
        label="Password"
        placeholder="Masukan password anda"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <ButtonCustom text="Sign In" color="orange" onPress={handleLogin} />
      <ButtonCustom
        text="Sign in with Google"
        color="red"
        onPress={() => handleSocialLogin('Google')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    justifyContent: 'flex-start',
  },
});

export default LoginScreen;
