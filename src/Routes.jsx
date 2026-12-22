import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import { persistedStore, store } from "./reducers/allReducers";
import ModalPopup from "./sitelayout/ModalPopup";
import Overlay from "./sitelayout/Overlay";
import LoginCommon from "./screens/LoginCommon";
import PublicHome from "./screens/PublicHome";


const Stack = createNativeStackNavigator();



// s CN=APCFSS MINI, OU=APCFSS, O=APCFSS, L=AMARAVATHI, ST=ANDHRA PRADESH, C=IN correct?
//   [no]:  PWD:Apcfss@786


export default function Routes() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistedStore}>
          <NavigationContainer>
            <ModalPopup />
            <Overlay />
            <Stack.Navigator
              initialRouteName="PublicHome"
              screenOptions={{ headerShown: false }}
            >
              {/* Login Screen */}
              <Stack.Screen name="PublicHome" component={PublicHome} />
              <Stack.Screen name="Login" component={LoginCommon} />
              
              <Stack.Screen name="HOME" component={PublicHome} />

            </Stack.Navigator>
          </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}
