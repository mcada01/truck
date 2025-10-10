import request from './request';
import {Parking} from '../types';

export const getParkings = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
const response = await request.get(`parkings?search=${search}&page=${page}&offset=${offset}`);
return response.data;
};

export const getParking = async (idParking: string) => {
const response = await request.get(`parkings/${idParking}`);
return response.data;
};

export const createParking = async (parkingData: Parking) => {
console.log('va a crear parking: ', parkingData)
const response = await request.post('parkings', parkingData);
console.log('llegó de crearlo', response.data)
return response.data;
};

export const updateParking = async ({idParking, parkingData}: { idParking: number; parkingData: Parking; }) => {
const response = await request.patch(`parkings/${idParking}`, parkingData);
return response.data;
};

export const deleteParking = async (idParking: string) => {
const response = await request.delete(`parkings/${idParking}`);
return response.data;
};