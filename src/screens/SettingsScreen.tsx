import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import {
  Navigation,
  NavigationFunctionComponent,
} from 'react-native-navigation';

type ScreenProps = {
  componentId: string;
};

const SettingsScreen: NavigationFunctionComponent<ScreenProps> = ({
  componentId,
}) => {
  const openHome = () => {
    Navigation.pop(componentId);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Button title="Go to Home" onPress={openHome} />
    </View>
  );
};

SettingsScreen.options = {
  topBar: {
    title: {
      text: 'Settings',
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

export default SettingsScreen;
