import request from './request';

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
  const response = await request.post('bookings', bookingData);
  return response.data;
};

export const startPayment = async (
  payload: { bookingId: number }
  ) => {
  const response = await request.post(
  'payments/create-checkout-session',
  payload
  );

  return response.data;
};
