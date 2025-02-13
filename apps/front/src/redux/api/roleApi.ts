import request from './request.ts';
import {Role} from '../types';

export const getRoles = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
  const response = await request.get(`roles?search=${search}&page=${page}&offset=${offset}`);
  return response.data;
};

export const getRole = async (idRole: string) => {
  const response = await request.get(`roles/${idRole}`);
  return response.data;
};

export const createRole = async (roleData: Role) => {
  const response = await request.post('roles', roleData);
  return response.data;
};

export const updateRole = async ({idRole, roleData}: { idRole: number; roleData: Role; }) => {
  const response = await request.patch(`roles/${idRole}`, roleData);
  return response.data;
};

export const deleteRole = async (idRole: string) => {
  const response = await request.delete(`roles/${idRole}`);
  return response.data;
};