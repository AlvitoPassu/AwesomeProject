import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Title from './components/Title';
import InputField from './components/InputField';
import ButtonCustom from './components/ButtonCustom';

const LoginScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [phonenumber, setPhonenumber] = useState('');

  const onSignIn = () => {
    console.log('Name:', name);
    console.log('Username:', username);
    console.log('Email:', email);
    console.log('Address:', address);
    console.log('Phone Number:', phonenumber);
  };

  return (
    <View style={styles.container}>
      <Title text="Registration" />

      <InputField
        label="Name"
        placeholder="Masukan nama lengkap anda"
        value={name}
        onChangeText={setName}
      />

      <InputField
        label="Username"
        placeholder="Masukan username anda"
        value={username}
        onChangeText={setUsername}
      />

      <InputField
        label="Email"
        placeholder="Masukan email anda"
        value={email}
        onChangeText={setEmail}
      />

      <InputField
        label="Address"
        placeholder="Masukan alamat anda"
        value={address}
        onChangeText={setAddress}
      />

      <InputField
        label="No Telp"
        placeholder="Masukan no telp anda"
        value={phonenumber}
        keyboardType="numeric"
        onChangeText={text => {
          const numericText = text.replace(/[^0-9]/g, '');
          setPhonenumber(numericText);
        }}
      />

      <ButtonCustom text="Register" color="#b200ed" onPress={onSignIn} />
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
