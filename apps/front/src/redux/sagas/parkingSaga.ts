import {createParking, deleteParking, getParking, getParkings, updateParking} from '../api';
import {setLoading} from '../slices/loader';
import {PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, Parking} from '../types';
import {call, put, takeLatest} from 'redux-saga/effects';
import {
createParkingFailure,
createParkingRequest,
createParkingSuccess,
deleteParkingFailure,
deleteParkingRequest,
deleteParkingSuccess,
getParkingFailure,
getParkingRequest,
getParkingsFailure,
getParkingsRequest,
getParkingsSuccess,
getParkingSuccess,
updateParkingFailure,
updateParkingRequest,
updateParkingSuccess
} from '../slices/parkingSlice';

function* getParkingsSaga (action: PayloadAction<PaginateOptions>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(getParkings, action.payload);
    yield put(getParkingsSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getParkingsFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getParkingSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(getParking, action.payload);
    yield put(getParkingSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getParkingFailure(error.message));
    yield put(setLoading(false));
  }
}

function* createParkingsSaga (action: PayloadAction<Parking>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(createParking, action.payload);
    yield put(createParkingSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const {status, data} = error.response;
      if (status === 302 && data.message === 'Parking already exists') {
        message = 'El rol ya existe';
      }
    }
    yield put(createParkingFailure(message));
    yield put(setLoading(false));
  }
}

function* updateParkingsSaga (action: PayloadAction<{ idParking: number; parkingData: Parking; }>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(updateParking, action.payload);
    yield put(updateParkingSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const {status, data} = error.response;
      if (status === 302 && data.message === 'Parking already exists') {
        message = 'El rol ya existe';
      }
    }
    yield put(updateParkingFailure(message));
    yield put(setLoading(false));
  }
}

function* deleteParkingSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(deleteParking, action.payload);
    yield put(deleteParkingSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(deleteParkingFailure(error.message));
    yield put(setLoading(false));
  }
}

export function* watchParking () {
  yield takeLatest(getParkingsRequest.type, getParkingsSaga);
  yield takeLatest(getParkingRequest.type, getParkingSaga);
  yield takeLatest(deleteParkingRequest.type, deleteParkingSaga);
  yield takeLatest(updateParkingRequest.type, updateParkingsSaga);
  yield takeLatest(createParkingRequest.type, createParkingsSaga);
}
