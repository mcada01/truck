import request from './request.ts';
import {User} from '../types';

export const loginUser = async ({username, password}: { username: string; password: string; }) => {
  const response = await request.post('auth', {username, password});
  return response.data;
};


export const forgotPassword = async ({email_address}: { email_address: string; }) => {
  const response = await request.post('auth/forgot-password', {email_address});
  return response.data;
};


export const recoverPassword = async ({token, password}: { token: string; password: string; }) => {
  const response = await request.post('auth/recover-password', {token, password});
  return response.data;
};

export const changePassword = async ({newPassword, oldPassword}: { newPassword: string; oldPassword: string; }) => {
  const response = await request.post('auth/change-password', {newPassword, oldPassword});
  return response.data;
};

export const restoreLoginUser = async () => {
  const response = await request.get('auth/validate-token');
  return response.data;
};


export const getUsers = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
  const response = await request.get(`users?search=${search}&page=${page}&offset=${offset}`);
  return response.data;
};

export const getUser = async (idUser: string) => {
  const response = await request.get(`users/${idUser}`);
  return response.data;
};

export const createUser = async (userData: User) => {
  const response = await request.post('users', userData);
  return response.data;
};

export const updateUser = async ({idUser, userData}: { idUser: number; userData: User; }) => {
  const response = await request.patch(`users/${idUser}`, userData);
  return response.data;
};

export const deleteUser = async (idUser: string) => {
  const response = await request.delete(`users/${idUser}`);
  return response.data;
};