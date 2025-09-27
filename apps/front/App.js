import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Router from './src/router/Router';
import { Provider } from "react-redux";
import { store } from "./src/redux/store";
import AlertList from './src/components/AlertList.tsx';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from "./src/context/AuthProvider.tsx";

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
    )
}
//import React from 'react';
//import { Provider, useDispatch, useSelector } from 'react-redux';
//import store, { RootState } from './src/redux/store';
//import { decrement } from './src/redux/slices/counterSlice';
//
//export default function App() {
//  return (
//    <Provider store={store}>
//      <Counter />
//    </Provider>
//  );
//}
//
//function Counter() {
//  const dispatch = useDispatch();
//  const value = useSelector((state: RootState) => state.counter.value);
//
//  return (
//    <>
//      <button onClick={() => dispatch({ type: 'counter/incrementAsync' })}>
//        Increment async
//      </button>
//      <button onClick={() => dispatch(decrement())}>Decrement</button>
//      <p>Value: {value}</p>
//    </>
//  );
//}
