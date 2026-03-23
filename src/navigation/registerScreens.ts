import { Navigation } from 'react-native-navigation';
import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { HOME_SCREEN, SETTINGS_SCREEN } from './screenNames';

export const registerScreens = () => {
  Navigation.registerComponent(HOME_SCREEN, () => HomeScreen);
  Navigation.registerComponent(SETTINGS_SCREEN, () => SettingsScreen);
};
