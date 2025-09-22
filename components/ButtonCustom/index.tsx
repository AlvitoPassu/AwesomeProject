import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';

interface ButtonCustomProps {
  text: string;
  color: string;
  onPress: () => void;
}

const ButtonCustom: React.FC<ButtonCustomProps> = ({text, color, onPress}) => {
  return (
    <TouchableOpacity
      style={[styles.button, {backgroundColor: color}]}
      onPress={onPress}>
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
  },
});

export default ButtonCustom;
