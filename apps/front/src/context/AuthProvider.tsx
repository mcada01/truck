import React, { createContext, useEffect, ReactNode } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/Loader';
import {restoreLoginRequest} from '../redux/slices/userSlice.ts';
import {setPermissions} from '../redux/slices/authSlice.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AuthContextProps {
isAuthenticated: boolean;
user: User | null;
permissions: string[];
hasPermission: (requiredPermission: string) => boolean;
}

export const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state: any) => state.auth.isAuthenticated);
  const isLoaded = useSelector((state: any) => state.auth.isLoaded);
  const user = useSelector((state: any) => state.auth.user);
  const permissions = useSelector((state: any) => state.auth.permissions);

  useEffect(() => {
    const access_token = AsyncStorage.getItem('access_token');

    if (access_token) {
      dispatch(restoreLoginRequest());
    } else {
      dispatch(setPermissions([]));
    }
  }, []);

  const hasPermission = (requiredPermission: string) => {
    return permissions.includes(requiredPermission);
  };

  if (!isLoaded) {
    return <Loader show={true} />;
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, permissions, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};
