import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, PaginateResult, Booking} from '../types';

interface BookingState {
errorGetBookingsRequest: boolean;
requestingGetBookingsRequest: boolean;
successfulGetBookingsRequest: boolean;
dataGetBookingsRequest: any,
errorGetBookingRequest: boolean;
requestingGetBookingRequest: boolean;
successfulGetBookingRequest: boolean;
dataGetBookingRequest: any,
dataErrorGetBookingRequest: string | null;
dataErrorGetBookingsRequest: string | null;
errorCreateBookingRequest: boolean;
requestingCreateBookingRequest: boolean;
successfulCreateBookingRequest: boolean;
dataCreateBookingRequest: any,
dataErrorCreateBookingRequest: string | null;
errorUpdateBookingRequest: boolean;
requestingUpdateBookingRequest: boolean;
successfulUpdateBookingRequest: boolean;
dataUpdateBookingRequest: any,
dataErrorUpdateBookingRequest: string | null;
errorDeleteBookingRequest: boolean;
requestingDeleteBookingRequest: boolean;
successfulDeleteBookingRequest: boolean;
dataDeleteBookingRequest: any,
dataErrorDeleteBookingRequest: string | null;
errorStartPaymentRequest: boolean;
requestingStartPaymentRequest: boolean;
successfulStartPaymentRequest: boolean;
dataStartPaymentRequest: any,
dataErrorStartPaymentRequest: string | null;
}

const initialState: BookingState = {
errorGetBookingsRequest: false,
requestingGetBookingsRequest: false,
successfulGetBookingsRequest: false,
dataGetBookingsRequest: null,
dataErrorGetBookingsRequest: null,
errorGetBookingRequest: false,
requestingGetBookingRequest: false,
successfulGetBookingRequest: false,
dataGetBookingRequest: null,
dataErrorGetBookingRequest: null,
errorCreateBookingRequest: false,
requestingCreateBookingRequest: false,
successfulCreateBookingRequest: false,
dataCreateBookingRequest: null,
dataErrorCreateBookingRequest: null,
errorUpdateBookingRequest: false,
requestingUpdateBookingRequest: false,
successfulUpdateBookingRequest: false,
dataUpdateBookingRequest: null,
dataErrorUpdateBookingRequest: null,
errorDeleteBookingRequest: false,
requestingDeleteBookingRequest: false,
successfulDeleteBookingRequest: false,
dataDeleteBookingRequest: null,
dataErrorDeleteBookingRequest: null,
errorStartPaymentRequest: false,
requestingStartPaymentRequest: false,
successfulStartPaymentRequest: false,
dataStartPaymentRequest: null,
dataErrorStartPaymentRequest: null,
};

export const bookingSlice = createSlice({
name: 'booking',
initialState,
reducers: {
getBookingsRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetBookingsRequest = true;
      state.errorGetBookingsRequest = false;
      state.successfulGetBookingsRequest = false;
      state.dataGetBookingsRequest = null;
      state.dataErrorGetBookingsRequest = null;
    },
    getBookingsSuccess: (state, action: PayloadAction<PaginateResult<Booking>>) => {
      state.dataGetBookingsRequest = action.payload;
      state.requestingGetBookingsRequest = false;
      state.successfulGetBookingsRequest = true;
    },
    getBookingsFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetBookingsRequest = action.payload;
      state.errorGetBookingsRequest = true;
      state.successfulGetBookingsRequest = false;
    },
    getBookingsReset: (state) => {
      state.requestingGetBookingsRequest = false;
      state.errorGetBookingsRequest = false;
      state.successfulGetBookingsRequest = false;
      state.dataGetBookingsRequest = null;
      state.dataErrorGetBookingsRequest = null;
    },

    getBookingRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetBookingRequest = true;
      state.errorGetBookingRequest = false;
      state.successfulGetBookingRequest = false;
      state.dataGetBookingRequest = null;
      state.dataErrorGetBookingRequest = null;
    },
    getBookingSuccess: (state, action: PayloadAction<Booking>) => {
      state.dataGetBookingRequest = action.payload;
      state.requestingGetBookingRequest = false;
      state.successfulGetBookingRequest = true;
    },
    getBookingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetBookingRequest = action.payload;
      state.errorGetBookingRequest = true;
      state.successfulGetBookingRequest = false;
    },
    getBookingReset: (state) => {
      state.requestingGetBookingRequest = false;
      state.errorGetBookingRequest = false;
      state.successfulGetBookingRequest = false;
      state.dataGetBookingRequest = null;
      state.dataErrorGetBookingRequest = null;
    },

    createBookingRequest: (state, action: PayloadAction<Booking>) => {
      state.requestingCreateBookingRequest = true;
      state.errorCreateBookingRequest = false;
      state.successfulCreateBookingRequest = false;
      state.dataCreateBookingRequest = null;
      state.dataErrorCreateBookingRequest = null;
    },
    createBookingSuccess: (state, action: PayloadAction<Booking>) => {
      state.dataCreateBookingRequest = action.payload;
      state.requestingCreateBookingRequest = false;
      state.successfulCreateBookingRequest = true;
    },
    createBookingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorCreateBookingRequest = action.payload;
      state.errorCreateBookingRequest = true;
      state.successfulCreateBookingRequest = false;
    },
    createBookingReset: (state) => {
      state.requestingCreateBookingRequest = false;
      state.errorCreateBookingRequest = false;
      state.successfulCreateBookingRequest = false;
      state.dataCreateBookingRequest = null;
      state.dataErrorCreateBookingRequest = null;
    },
    updateBookingRequest: (state, action: PayloadAction<{ idBooking: string, bookingData: any }>) => {
      state.requestingUpdateBookingRequest = true;
      state.errorUpdateBookingRequest = false;
      state.successfulUpdateBookingRequest = false;
      state.dataUpdateBookingRequest = null;
      state.dataErrorUpdateBookingRequest = null;
    },
    updateBookingSuccess: (state, action: PayloadAction<Booking>) => {
      state.dataUpdateBookingRequest = action.payload;
      state.requestingUpdateBookingRequest = false;
      state.successfulUpdateBookingRequest = true;
    },
    updateBookingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorUpdateBookingRequest = action.payload;
      state.errorUpdateBookingRequest = true;
      state.successfulUpdateBookingRequest = false;
    },
    updateBookingReset: (state) => {
      state.requestingUpdateBookingRequest = false;
      state.errorUpdateBookingRequest = false;
      state.successfulUpdateBookingRequest = false;
      state.dataUpdateBookingRequest = null;
      state.dataErrorUpdateBookingRequest = null;
    },
    deleteBookingRequest: (state, action: PayloadAction<any>) => {
      state.requestingDeleteBookingRequest = true;
      state.errorDeleteBookingRequest = false;
      state.successfulDeleteBookingRequest = false;
      state.dataDeleteBookingRequest = null;
      state.dataErrorDeleteBookingRequest = null;
    },
    deleteBookingSuccess: (state, action: PayloadAction<Booking>) => {
      state.dataDeleteBookingRequest = action.payload;
      state.requestingDeleteBookingRequest = false;
      state.successfulDeleteBookingRequest = true;
    },
    deleteBookingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorDeleteBookingRequest = action.payload;
      state.errorDeleteBookingRequest = true;
      state.successfulDeleteBookingRequest = false;
    },
    deleteBookingReset: (state) => {
      state.requestingDeleteBookingRequest = false;
      state.errorDeleteBookingRequest = false;
      state.successfulDeleteBookingRequest = false;
      state.dataDeleteBookingRequest = null;
      state.dataErrorDeleteBookingRequest = null;
    },
    startPaymentRequest: (state, action: PayloadAction<{ bookingId: number }>) => {
      state.requestingStartPaymentRequest = true;
      state.errorStartPaymentRequest = false;
      state.successfulStartPaymentRequest = false;
      state.dataStartPaymentRequest = null;
      state.dataErrorStartPaymentRequest = null;
    },
    startPaymentSuccess: (state, action: PayloadAction<any>) => {
      state.dataStartPaymentRequest = action.payload;
      state.requestingStartPaymentRequest = false;
      state.successfulStartPaymentRequest = true;
    },
    startPaymentFailure: (state, action: PayloadAction<any>) => {
      state.dataErrorStartPaymentRequest = action.payload;
      state.errorStartPaymentRequest = true;
      state.successfulStartPaymentRequest = false;
    },
    startPaymentReset: (state) => {
      state.requestingStartPaymentRequest = false;
      state.errorStartPaymentRequest = false;
      state.successfulStartPaymentRequest = false;
      state.dataStartPaymentRequest = null;
      state.dataErrorStartPaymentRequest = null;
    },
  }
});

export const {
  getBookingsRequest,
  getBookingsSuccess,
  getBookingsFailure,
  getBookingsReset,
  getBookingRequest,
  getBookingSuccess,
  getBookingFailure,
  getBookingReset,
  createBookingRequest,
  createBookingSuccess,
  createBookingFailure,
  createBookingReset,
  updateBookingRequest,
  updateBookingSuccess,
  updateBookingFailure,
  updateBookingReset,
  deleteBookingRequest,
  deleteBookingSuccess,
  deleteBookingFailure,
  deleteBookingReset,
  startPaymentRequest,
  startPaymentSuccess,
  startPaymentFailure,
  startPaymentReset,
} = bookingSlice.actions;
export default bookingSlice.reducer;


