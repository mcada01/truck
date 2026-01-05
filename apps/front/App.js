import { Provider } from "react-redux";
import { store } from "./src/redux/store";
import AlertList from './src/components/AlertList.tsx';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from "./src/context/AuthProvider.tsx";
import Router from './src/router/Router';

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AuthProvider>
          <AlertList />
          <Router />
        </AuthProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
