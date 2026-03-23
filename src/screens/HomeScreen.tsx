import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import {
  Navigation,
  NavigationFunctionComponent,
} from 'react-native-navigation';
import { SETTINGS_SCREEN } from '../navigation/screenNames';

type ScreenProps = {
  componentId: string;
};

const HomeScreen: NavigationFunctionComponent<ScreenProps> = ({
  componentId,
}) => {
  const openSettings = () => {
    Navigation.push(componentId, {
      component: {
        name: SETTINGS_SCREEN,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen!</Text>
      <Button title="Go to Setting" onPress={openSettings} />
    </View>
  );
};

HomeScreen.options = {
  topBar: {
    title: {
      text: 'Home',
    },
  },
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default HomeScreen;
