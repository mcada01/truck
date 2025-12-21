import request from './request';
import { Linking } from 'react-native';
import {Booking} from '../types';

export const getBookings = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
const response = await request.get(`bookings?search=${search}&page=${page}&offset=${offset}`);
return response.data;
};

export const getBooking = async (idBooking: string) => {
const response = await request.get(`bookings/${idBooking}`);
return response.data;
};

export const createBooking = async (bookingData: Booking) => {
const bookingResponse = await request.post(`bookings`, bookingData);
const bookingId = bookingResponse.data.idBooking;

const response = await request.post(`payments/create-checkout-session`, { bookingId, total: bookingData.total });

const { url } = response.data;

if (url) {
  await Linking.openURL(url);
}

return bookingResponse.data;
};
