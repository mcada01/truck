import request from './request.ts';
import {Permission} from '../types';

export const getPermissions = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
  const response = await request.get(`permissions?search=${search}&page=${page}&offset=${offset}`);
  return response.data;
};

export const getPermission = async (idPermission: string) => {
  const response = await request.get(`permissions/${idPermission}`);
  return response.data;
};

export const createPermission = async (permissionData: Permission) => {
  const response = await request.post('permissions', permissionData);
  return response.data;
};

export const updatePermission = async ({idPermission, permissionData}: { idPermission: number; permissionData: Permission; }) => {
  const response = await request.patch(`permissions/${idPermission}`, permissionData);
  return response.data;
};

export const deletePermission = async (idPermission: string) => {
  const response = await request.delete(`permissions/${idPermission}`);
  return response.data;
};