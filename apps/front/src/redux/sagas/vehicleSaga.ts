import {createVehicle, deleteVehicle, getVehicle, getVehicles, updateVehicle, saveVehicle} from '../api';
import {setLoading} from '../slices/loader';
import {PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, Vehicle} from '../types';
import {call, put, takeLatest} from 'redux-saga/effects';
import {
createVehicleFailure,
createVehicleRequest,
createVehicleSuccess,
deleteVehicleFailure,
deleteVehicleRequest,
deleteVehicleSuccess,
getVehicleFailure,
getVehicleRequest,
getVehiclesFailure,
getVehiclesRequest,
getVehiclesSuccess,
getVehicleSuccess,
updateVehicleFailure,
updateVehicleRequest,
updateVehicleSuccess,
saveVehicleFailure,
saveVehicleRequest,
saveVehicleSuccess,
} from '../slices/vehicleSlice';

function* getVehiclesSaga (action: PayloadAction<PaginateOptions>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const vehicles = yield call(getVehicles, action.payload);
    yield put(getVehiclesSuccess(vehicles));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getVehiclesFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getVehicleSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(getVehicle, action.payload);
    yield put(getVehicleSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getVehicleFailure(error.message));
    yield put(setLoading(false));
  }
}

function* createVehiclesSaga (action: PayloadAction<Vehicle>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const vehicles = yield call(createVehicle, action.payload);
    yield put(createVehicleSuccess(vehicles));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(createVehicleFailure(error?.response?.data?.message || error.message));
    yield put(setLoading(false));
  }
}

function* updateVehiclesSaga (action: PayloadAction<{ idVehicle: number; roleData: Vehicle; }>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const vehicles = yield call(updateVehicle, action.payload);
    yield put(updateVehicleSuccess(vehicles));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(updateVehicleFailure(error?.response?.data?.message || error.message));
    yield put(setLoading(false));
  }
}

function* deleteVehicleSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(deleteVehicle, action.payload);
    yield put(deleteVehicleSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(deleteVehicleFailure(error.message));
    yield put(setLoading(false));
  }
}

function* saveVehiclesSaga (action: PayloadAction<{vehicleData: Vehicle; idVehicle: number;}>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const vehicles = yield call(saveVehicle, action.payload);
    yield put(saveVehicleSuccess(vehicles));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(saveVehicleFailure(error?.response?.data?.message || error.message));
    yield put(setLoading(false));
  }
}

export function* watchVehicle () {
  yield takeLatest(getVehiclesRequest.type, getVehiclesSaga);
  yield takeLatest(getVehicleRequest.type, getVehicleSaga);
  yield takeLatest(deleteVehicleRequest.type, deleteVehicleSaga);
  yield takeLatest(updateVehicleRequest.type, updateVehiclesSaga);
  yield takeLatest(createVehicleRequest.type, createVehiclesSaga);
  yield takeLatest(saveVehicleRequest.type, saveVehiclesSaga);
}
