// In App.js in a new project

import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './telas/Home';
import TelaCad from './telas/TelaCad';
import TelaEditar from './telas/TelaEditar';
import ListarClientes from './telas/ListarClientes';

const RootStack = createNativeStackNavigator({
  screens: {
    Home: Home,
    ListarClientes: ListarClientes,
    TelaCad: TelaCad,
    TelaEditar: TelaEditar,
  },
});


const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}