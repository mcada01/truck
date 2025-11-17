import request from './request';
import {Vehicle} from '../types';

export const getVehicles = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
const response = await request.get(`vehicles?search=${search}&page=${page}&offset=${offset}`);
return response.data;
};

export const getVehicle = async (idVehicle: string) => {
const response = await request.get(`vehicles/${idVehicle}`);
return response.data;
};

export const createVehicle = async (vehicleData: Vehicle) => {
const response = await request.post('vehicles', vehicleData);
return response.data;
};

export const updateVehicle = async ({idVehicle, vehicleData}: { idVehicle: number; vehicleData: Vehicle; }) => {
const response = await request.patch(`vehicles/${idVehicle}`, vehicleData);
return response.data;
};

export const deleteVehicle = async (idVehicle: string) => {
const response = await request.delete(`vehicles/${idVehicle}`);
return response.data;
};

export const saveVehicle = async ({vehicleData, idVehicle}: {vehicleData: Vehicle; idVehicle: number;}) => {
let response;
if (idVehicle) {
    response = await request.patch(`vehicles/${idVehicle}`, vehicleData);
} else {
    response = await request.post('vehicles', vehicleData);
}

return response?.data;
};
