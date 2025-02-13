import {createPermission, deletePermission, getPermission, getPermissions, updatePermission} from '../api';
import {setLoading} from '../slices/loader.ts';
import {PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, Permission} from '../types';
import {call, put, takeLatest} from 'redux-saga/effects';
import {
  createPermissionFailure,
  createPermissionRequest,
  createPermissionSuccess,
  deletePermissionFailure,
  deletePermissionRequest,
  deletePermissionSuccess,
  getPermissionFailure,
  getPermissionRequest,
  getPermissionsFailure,
  getPermissionsRequest,
  getPermissionsSuccess,
  getPermissionSuccess,
  updatePermissionFailure,
  updatePermissionRequest,
  updatePermissionSuccess
} from '../slices/permissionSlice.ts';

function* getPermissionsSaga (action: PayloadAction<PaginateOptions>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(getPermissions, action.payload);
    yield put(getPermissionsSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getPermissionsFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getPermissionSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(getPermission, action.payload);
    yield put(getPermissionSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getPermissionFailure(error.message));
    yield put(setLoading(false));
  }
}

function* createPermissionsSaga (action: PayloadAction<Permission>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(createPermission, action.payload);
    yield put(createPermissionSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const {status, data} = error.response;
      if (status === 302 && data.message === 'Permission already exists') {
        message = 'El rol ya existe';
      }
    }
    yield put(createPermissionFailure(message));
    yield put(setLoading(false));
  }
}

function* updatePermissionsSaga (action: PayloadAction<{ idPermission: number; permissionData: Permission; }>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(updatePermission, action.payload);
    yield put(updatePermissionSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const {status, data} = error.response;
      if (status === 302 && data.message === 'Permission already exists') {
        message = 'El rol ya existe';
      }
    }
    yield put(updatePermissionFailure(message));
    yield put(setLoading(false));
  }
}

function* deletePermissionSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(deletePermission, action.payload);
    yield put(deletePermissionSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(deletePermissionFailure(error.message));
    yield put(setLoading(false));
  }
}

export function* watchPermission () {
  yield takeLatest(getPermissionsRequest.type, getPermissionsSaga);
  yield takeLatest(getPermissionRequest.type, getPermissionSaga);
  yield takeLatest(deletePermissionRequest.type, deletePermissionSaga);
  yield takeLatest(updatePermissionRequest.type, updatePermissionsSaga);
  yield takeLatest(createPermissionRequest.type, createPermissionsSaga);
}
