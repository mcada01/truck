import request from './request';
import {Amenity} from '../types';

export const getAmenities = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
    console.log('llegó al api')
    const response = await request.get(`amenities?search=${search}&page=${page}&offset=${offset}`);
    console.log('respuesta: ', response)
    return response.data;
};