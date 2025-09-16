import request from './request.ts';
import {Amenity} from '../types';

export const getAmenities = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
    const response = await request.get(`amenities?search=${search}&page=${page}&offset=${offset}`);
    return response.data;
};