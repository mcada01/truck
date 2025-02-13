import {setLoading} from '../slices/loader.ts';
import {PayloadAction} from '@reduxjs/toolkit';
import {call, put, takeLatest} from 'redux-saga/effects';
import {getDashboardByCommuneFailure, getDashboardByCommuneRequest, getDashboardByCommuneSuccess, getDashboardFailure, getDashboardRequest, getDashboardSuccess} from '../slices/dashboardSlice.ts';
import {getDashboard, getDashboardByCommune} from '../api';

function* getDashboardSaga (
  action: PayloadAction<any>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const dashboard = yield call(getDashboard, action.payload);
    yield put(getDashboardSuccess(dashboard));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getDashboardFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getDashboardByCommuneSaga (
  action: PayloadAction<any>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const dashboard = yield call(getDashboardByCommune, action.payload);
    yield put(getDashboardByCommuneSuccess(dashboard));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getDashboardByCommuneFailure(error.message));
    yield put(setLoading(false));
  }
}

export function* watchDashboard () {
  yield takeLatest(getDashboardRequest.type, getDashboardSaga);
  yield takeLatest(getDashboardByCommuneRequest.type, getDashboardByCommuneSaga);
}
