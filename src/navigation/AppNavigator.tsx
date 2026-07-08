import React, { useEffect } from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import NafDashboardScreen from '../screens/NafDashboardScreen';
import NafQueueScreen from '../screens/NafQueueScreen';
import NafRequestDetailScreen from '../screens/NafRequestDetailScreen';
import TrainingScreen from '../screens/TrainingScreen';
import NewSupportRequestScreen from '../screens/NewSupportRequestScreen';
import RequesterHistoryScreen from '../screens/RequesterHistoryScreen';
import EventsScreen from '../screens/EventsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator(){

    return(

        <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{
                headerShown:false
            }}
        >

            <Stack.Screen
                name="Login"
                component={LoginScreen}
            />

            <Stack.Screen
                name="NafDashboard"
                component={NafDashboardScreen}
            />

            <Stack.Screen
                name="NafQueue"
                component={NafQueueScreen}
            />

            <Stack.Screen
                name="NafDetail"
                component={NafRequestDetailScreen}
            />

            <Stack.Screen
                name="Training"
                component={TrainingScreen}
            />

            <Stack.Screen
                name="RequesterNew"
                component={NewSupportRequestScreen}
            />

            <Stack.Screen
                name="RequesterHistory"
                component={RequesterHistoryScreen}
            />

            <Stack.Screen
                name="RequesterEvents"
                component={EventsScreen}
            />

        </Stack.Navigator>

    );

}