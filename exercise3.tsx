import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

const BiodataDiri = () => {
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={require('./gambar/v.png')} />

      <View style={styles.titleContainer}>
        <Text style={styles.title}>BIODATA DIRI MAHASISWA FILKOM</Text>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.text}>
          <Text style={styles.bold}>Nama:</Text> Passu, Alvito Karunia
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Asal:</Text> Palu, Sulawesi Tengah
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>TTL:</Text> Palu, 23 November 2004
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Umur:</Text> 20 Tahun
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Fakultas:</Text> Ilmu Komputer
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Program Studi:</Text> Teknik Informatika
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Status:</Text> Mahasiswa sibuk
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Hobi:</Text> Tidur, makan, main game,
          nyanyi, olahraga kadang-kadang
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'black',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: 'white',
    marginBottom: 16,
  },
  titleContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 70,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 16,
  },
  title: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  textContainer: {
    width: '100%',
  },
  text: {
    fontSize: 21,
    marginBottom: 6,
    color: 'white',
  },
  bold: {
    fontWeight: 'bold',
  },
});

export default BiodataDiri;
