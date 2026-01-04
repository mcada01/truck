import {createBooking, deleteBooking, getBooking, getBookings, updateBooking, startPayment} from '../api';
import {setLoading} from '../slices/loader';
import {PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, Booking} from '../types';
import {call, put, takeLatest} from 'redux-saga/effects';
import {
createBookingFailure,
createBookingRequest,
createBookingSuccess,
deleteBookingFailure,
deleteBookingRequest,
deleteBookingSuccess,
getBookingFailure,
getBookingRequest,
getBookingsFailure,
getBookingsRequest,
getBookingsSuccess,
getBookingSuccess,
updateBookingFailure,
updateBookingRequest,
updateBookingSuccess,
startPaymentFailure,
startPaymentRequest,
startPaymentSuccess,
} from '../slices/bookingSlice';

function* getBookingsSaga (action: PayloadAction<PaginateOptions>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const bookings = yield call(getBookings, action.payload);
    yield put(getBookingsSuccess(bookings));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getBookingsFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getBookingSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(getBooking, action.payload);
    yield put(getBookingSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getBookingFailure(error.message));
    yield put(setLoading(false));
  }
}

function* createBookingsSaga (action: PayloadAction<Booking>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const bookings = yield call(createBooking, action.payload);
    yield put(createBookingSuccess(bookings));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    yield put(createBookingFailure(message));
    yield put(setLoading(false));
  }
}

function* updateBookingsSaga (action: PayloadAction<{ idBooking: number; bookingData: Booking; }>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const bookings = yield call(updateBooking, action.payload);
    yield put(updateBookingSuccess(bookings));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    yield put(updateBookingFailure(message));
    yield put(setLoading(false));
  }
}

function* deleteBookingSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(deleteBooking, action.payload);
    yield put(deleteBookingSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(deleteBookingFailure(error.message));
    yield put(setLoading(false));
  }
}

function* startPaymentSaga (action: PayloadAction<{ bookingId: number }>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const bookings = yield call(startPayment, action.payload);
    yield put(startPaymentSuccess(bookings));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    yield put(startPaymentFailure(message));
    yield put(setLoading(false));
  }
}

export function* watchBooking () {
  yield takeLatest(getBookingsRequest.type, getBookingsSaga);
  yield takeLatest(getBookingRequest.type, getBookingSaga);
  yield takeLatest(deleteBookingRequest.type, deleteBookingSaga);
  yield takeLatest(updateBookingRequest.type, updateBookingsSaga);
  yield takeLatest(createBookingRequest.type, createBookingsSaga);
  yield takeLatest(startPaymentRequest.type, startPaymentSaga);
}
