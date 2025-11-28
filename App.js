import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import Inicio from "./screens/Inicio.js";
import Detalle from "./screens/Detalle.js";
import Ajustes from "./screens/Ajuste.js";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={Inicio} />
        <Stack.Screen name="Detalle" component={Detalle} />
        <Stack.Screen name="Ajustes" component={Ajustes} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
