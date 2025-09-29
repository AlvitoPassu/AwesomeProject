import {StyleSheet, View, Image, Dimensions} from 'react-native';
import React from 'react';

const {width} = Dimensions.get('window');

const Flexbox = () => {
  return (
    <View style={styles.container}>
      <View style={styles.redContainer}>
        <View style={styles.row}>
          <View style={styles.box1} />
          <View style={styles.box2} />
          <View style={styles.box3} />
        </View>
      </View>

      <View style={styles.whiteContainer}>
        <Image
          style={styles.image}
          source={require('./gambar/logo-with-motto-3.png')}
          resizeMode="contain"
        />
      </View>

      <View style={styles.blueContainer}>
        <View style={styles.row}>
          <View style={styles.box4} />
          <View style={styles.box5} />
          <View style={styles.box6} />
        </View>
      </View>
    </View>
  );
};

export default Flexbox;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  redContainer: {
    flex: 1,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  whiteContainer: {
    flex: 4,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: width * 0.8,
    height: width * 0.8,
  },
  blueContainer: {
    flex: 1,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  box1: {
    height: 75,
    width: 75,
    backgroundColor: 'black',
    marginHorizontal: 10,
  },
  box2: {
    height: 75,
    width: 75,
    backgroundColor: 'yellow',
    marginHorizontal: 10,
  },
  box3: {
    height: 75,
    width: 75,
    backgroundColor: 'black',
    marginHorizontal: 10,
  },
  box4: {
    height: 75,
    width: 75,
    backgroundColor: 'black',
    marginHorizontal: 20,
  },
  box5: {
    height: 75,
    width: 75,
    backgroundColor: 'yellow',
    marginHorizontal: 20,
  },
  box6: {
    height: 75,
    width: 75,
    backgroundColor: 'black',
    marginHorizontal: 20,
  },
});
