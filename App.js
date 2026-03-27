import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator} from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottpm-tabs';
import { IonIcons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import MessagesScreen from "./screens/MessagesScreen";

const Stack = createNativeStackNavigator();
const tab = createBottomTabNavigator();

function HomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen nome="Perfil" component={ProfileScreen}></Stack.Screen>
        </Stack.Navigator>
        
    )
}
